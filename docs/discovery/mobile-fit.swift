// macOS layout probe using pinned consumer labels. No application UI or dependencies.
import AppKit
import CoreText
struct Source:Decodable {let commit:String; let labels:[String:String]}
let input=try JSONDecoder().decode(Source.self,from:Data(contentsOf:URL(fileURLWithPath:"docs/evidence/mobile-source.json")))
precondition(input.commit=="cc629eb8760409acf261d74ff8329962733e47ff")
var rows=[[String:Any]]()
for key in input.labels.keys.sorted() {
    let login=key=="log_in"
    let hasIcon=login || key=="confirm_mark_as_delivered"
    let border=key=="handed_to_customer" ? 2 : 0
    for scale in [1.0,1.25,2.0] {
        let font=NSFont.systemFont(ofSize:16*scale,weight:login ? .heavy : .bold)
        let text=NSAttributedString(string:input.labels[key]!,attributes:[.font:font])
        let typesetter=CTTypesetterCreateWithAttributedString(text)
        let whole=CTLineCreateWithAttributedString(text)
        let advance=CTLineGetTypographicBounds(whole,nil,nil,nil)
        for width in [240,280,320] {
            let available=width-2*border-(hasIcon ? 30 : 0)
            var start=0, lines=0
            while start<text.length {
                let count=CTTypesetterSuggestLineBreak(typesetter,start,Double(available))
                precondition(count>0)
                start+=count
                lines+=1
            }
            let needed=24*scale*Double(lines)+Double(2*border)
            rows.append(["key":key,"scale":scale,"width":width,"available":available,
                         "font":font.fontName,"textWidth":advance,"lines":lines,"needed":needed])
        }
    }
}
precondition(rows.count==36)
try JSONSerialization.data(withJSONObject:rows,options:[.prettyPrinted,.sortedKeys])
    .write(to:URL(fileURLWithPath:"docs/evidence/mobile-fit.json"),options:.atomic)
