// Offline macOS measurement tool. No font registration or app dependencies.
import Foundation
import CoreText
import CoreGraphics
import CryptoKit

struct RGBA: Decodable { let r,g,b,a: Double }
struct Token: Decodable {
    let id, type: String
    let reference, space: String?
    let color: RGBA?
    let number: Double?
    enum CodingKeys: CodingKey { case id,type,reference,space,value,unit }
    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id = try c.decode(String.self,forKey:.id)
        type = try c.decode(String.self,forKey:.type)
        reference = try c.decodeIfPresent(String.self,forKey:.reference)
        space = try c.decodeIfPresent(String.self,forKey:.space)
        color = type == "color" && reference == nil ? try c.decode(RGBA.self,forKey:.value) : nil
        number = type == "number" ? try c.decode(Double.self,forKey:.value) : nil
        if number != nil {
            let unspecified = try c.decodeNil(forKey:.unit)
            precondition(unspecified && number! >= 0)
        }
    }
}
struct Metric: Decodable { let value: Double; let unit:String }
struct Face: Decodable { let family,style:String }
struct Style: Decodable {
    let node:String
    let font: Face
    let size:Double
    let tracking,lineHeight:Metric
    let `case`:String
}
struct Input: Decodable { let formatVersion:Int; let tokens:[Token]; let typography:[Style] }
let data = try JSONDecoder().decode(Input.self,from:Data(contentsOf:URL(fileURLWithPath:"foundations/foundations.json")))
precondition(data.formatVersion == 1)
let byID = Dictionary(uniqueKeysWithValues:data.tokens.map{($0.id,$0)})
let srgb = CGColorSpace(name:CGColorSpace.sRGB)!
var colors = [String:[CGFloat]]()
var radii = [String:CGFloat]()
for token in data.tokens {
    if let n = token.number {
        // This square leaves enough room to test the unmodified radius.
        let box = CGRect(x:0,y:0,width:256,height:256)
        let path = CGPath(roundedRect:box,cornerWidth:n,cornerHeight:n,transform:nil)
        precondition(path.boundingBoxOfPath == box && path.contains(CGPoint(x:128,y:128)))
        if n > 0 {
            precondition(!path.contains(CGPoint(x:n*0.25,y:n*0.25)))
            precondition(path.contains(CGPoint(x:n*0.35,y:n*0.35)))
        }
        radii[token.id] = n
        continue
    }
    var t = token
    var seen = Set<String>()
    while let id = t.reference {
        precondition(seen.insert(id).inserted && t.type == "color")
        t = byID[id]!
    }
    precondition(t.space == "srgb")
    let c = t.color!
    let native = CGColor(colorSpace:srgb,components:[c.r,c.g,c.b,c.a])!
    colors[token.id] = native.components!
}

let expected = ["Medium":"150243ddf761a60eec879f034b445ffc2d064f2c",
                "SemiBold":"cce8af5f3b035b3b72ba8b06b0f9480f1329d0d1",
                "Bold":"54933aaf71e38cec736f85ee0541d06ed276292a"]
var faces = [String:CGFont]()
for (style,digest) in expected {
    let url = URL(fileURLWithPath:NSHomeDirectory()+"/Library/Fonts/Fraunces-"+style+".ttf")
    let bytes = try Data(contentsOf:url)
    let hash = Insecure.SHA1.hash(data:bytes).map{String(format:"%02x",$0)}.joined()
    precondition(hash == digest,"Different Fraunces file")
    faces[style] = CGFont(CGDataProvider(data:bytes as CFData)!)!
}
// Compare individual outlines only when adjacent vertical ink ranges overlap.
func glyphPaths(_ line:CTLine, _ offset:CGFloat) -> [CGPath] {
    var paths=[CGPath]()
    for run in CTLineGetGlyphRuns(line) as! [CTRun] {
        let font=(CTRunGetAttributes(run) as NSDictionary)[kCTFontAttributeName] as! CTFont
        for i in 0..<CTRunGetGlyphCount(run) {
            var glyph=CGGlyph(), position=CGPoint.zero
            let one=CFRange(location:i,length:1)
            CTRunGetGlyphs(run,one,&glyph)
            CTRunGetPositions(run,one,&position)
            var matrix=CGAffineTransform(translationX:position.x,y:position.y+offset)
            if let path=CTFontCreatePathForGlyph(font,glyph,&matrix) {paths.append(path)}
        }
    }
    return paths
}
func intersects(_ first:CTLine,_ second:CTLine,_ height:CGFloat) -> Bool {
    let lower=glyphPaths(second,-height)
    for a in glyphPaths(first,0) {
        for b in lower where a.boundingBoxOfPath.intersects(b.boundingBoxOfPath) {
            if !a.intersection(b).isEmpty {return true}
        }
    }
    return false
}
var comparison=""
func svgPath(_ path:CGPath) -> String {
    var result=""
    path.applyWithBlock { element in
        let e=element.pointee
        let (command,count)=[("M",1),("L",1),("Q",2),("C",3),("Z",0)][Int(e.type.rawValue)]
        result+=command
        for i in 0..<count {result+=" \(e.points[i].x) \(e.points[i].y)"}
    }
    return result
}
func panel(_ title:String,_ first:CTLine,_ second:CTLine,_ height:CGFloat,_ x:Int)->String {
    let top=glyphPaths(first,0)
    let bottom=glyphPaths(second,-height)
    var result="<g transform='translate(\(x) 96)'><text font-size='17' font-weight='600'>\(title)</text><g transform='translate(0 105) scale(1 -1)'>"
    for (paths,fill) in [(top,"#251f43"),(bottom,"#8b420c")] {
        for path in paths {result+="<path fill='\(fill)' d='\(svgPath(path))'/>"}
    }
    for a in top {
        for b in bottom where a.boundingBoxOfPath.intersects(b.boundingBoxOfPath) {
            let overlap=a.intersection(b)
            if !overlap.isEmpty {
                result+="<path fill='#ff2857' stroke='#ff2857' stroke-width='1' d='\(svgPath(overlap))'/>"
            }
        }
    }
    return result+"</g></g>"
}
let phrases = ["Ágile pickup at Café Central. Please bring your package by Friday.",
               "ÁÉÍÓÚ gypq ÁÉÍÓÚ gypq ÁÉÍÓÚ gypq ÁÉÍÓÚ gypq ÁÉÍÓÚ gypq"]
var measurements = [[String:Any]]()
for style in data.typography {
    precondition(style.lineHeight.unit=="PIXELS" && ["PERCENT","PIXELS"].contains(style.tracking.unit))
    for scale in [1.0,1.25,2.0] {
        let size = style.size*scale
        let height = style.lineHeight.value*scale
        let tracking = style.tracking.value*(style.tracking.unit=="PIXELS" ? scale : size/100)
        var row:[String:Any] = ["node":style.node,"scale":scale,"size":size,"leading":height,"tracking":tracking]
        if style.font.family == "Fraunces" {
            let font = CTFontCreateWithGraphicsFont(faces[style.font.style]!,size,nil,nil)
            let name = CTFontCopyPostScriptName(font) as String
            precondition(name == "Fraunces-"+style.font.style)
            row["face"] = name
            func attributed(_ string:String) -> NSAttributedString {
                NSAttributedString(string:style.case=="UPPER" ? string.uppercased() : string,
                 attributes:[NSAttributedString.Key(kCTFontAttributeName as String):font,
                             NSAttributedString.Key(kCTKernAttributeName as String):tracking])
            }
            let single = CTLineCreateWithAttributedString(attributed("Abc"))
            row["width"] = CTLineGetTypographicBounds(single,nil,nil,nil)
            var wraps = [[String:Any]]()
            for (sample,phrase) in phrases.enumerated() {
                let text = attributed(phrase)
                let setter = CTTypesetterCreateWithAttributedString(text)
                for width in [280,560] {
                    var start=0, lines=0, widest=0.0, outside=0
                    var previous:CTLine?
                    var collisions=[Int]()
                    var alternate=[Int]()
                    let minimum=max(height,CTFontGetAscent(font)+CTFontGetDescent(font))
                    row["alternateLeading"]=minimum
                    var above=0.0, below=0.0, lastBottom=0.0, gap=height
                    // Model a fixed baseline interval with the font centered vertically.
                    let baseline=(height+CTFontGetAscent(font)-CTFontGetDescent(font))/2
                    row["baseline"]=baseline
                    while start<text.length {
                        let count = CTTypesetterSuggestLineBreak(setter,start,Double(width))
                        precondition(count>0)
                        let line = CTTypesetterCreateLine(setter,CFRange(location:start,length:count))
                        for run in CTLineGetGlyphRuns(line) as! [CTRun] {
                            let attrs=CTRunGetAttributes(run) as NSDictionary
                            let selected=attrs[kCTFontAttributeName] as! CTFont
                            precondition(CTFontCopyPostScriptName(selected) as String == name,"Unexpected fallback")
                        }
                        let ink = CTLineGetBoundsWithOptions(line,.useGlyphPathBounds)
                        above=max(above,ink.maxY-baseline)
                        below=max(below,baseline-ink.minY-height)
                        if let prior=previous {
                            let delta=height+baseline-ink.maxY-lastBottom
                            gap=min(gap,delta)
                            if delta<0 {
                                if intersects(prior,line,height) {
                                    collisions.append(lines)
                                    if style.node=="3:906" && scale==1 && width==280 && comparison.isEmpty {
                                        comparison=panel("Declared · 96 pt",prior,line,height,32)
                                            + panel("Experiment · 108.50 pt",prior,line,minimum,356)
                                    }
                                }
                                if intersects(prior,line,minimum) {alternate.append(lines)}
                            }
                        }
                        previous=line
                        lastBottom=baseline-ink.minY
                        if baseline-ink.maxY < -0.01 || baseline-ink.minY > height+0.01 {outside+=1}
                        widest=max(widest,CTLineGetTypographicBounds(line,nil,nil,nil)-CTLineGetTrailingWhitespaceWidth(line))
                        start+=count
                        lines+=1
                    }
                    wraps.append(["sample":sample,"alternateCollisions":alternate,"collisions":collisions,"width":width,"lines":lines,"widest":widest,"outside":outside,"above":above,"below":below,"minGap":lines>1 ? gap : NSNull() as Any])
                }
            }
            row["wraps"]=wraps
        }
        measurements.append(row)
    }
}
let report:[String:Any]=["colors":colors,"radii":radii,"metrics":measurements,"phrases":phrases]
let bytes = try JSONSerialization.data(withJSONObject:report,options:[.prettyPrinted,.sortedKeys])
try bytes.write(to:URL(fileURLWithPath:"docs/evidence/native.json"),options:.atomic)
print("Core Graphics",colors.count,"colors,",radii.count,"radii. Metrics",measurements.count)
precondition(!comparison.isEmpty)
let graphic="""
<svg xmlns="http://www.w3.org/2000/svg" width="680" height="400" viewBox="0 0 680 400" font-family="system-ui,sans-serif" fill="#251f43">
<title>Fraunces Display 2 Bold, adjacent line intersection</title>
<rect width="680" height="400" fill="#faf9f4"/>
<text x="32" y="42" font-size="23" font-weight="700">Fraunces Display 2 Bold · 88 pt</text>
<path d="M32 60H648" stroke="#bdb8aa"/>
\(comparison)
<text x="32" y="368" font-size="14">Pink marks overlapping glyphs. Both examples use the same line breaks.</text>
</svg>
"""
try graphic.write(toFile:"docs/evidence/native-leading.svg",atomically:true,encoding:.utf8)
