// Generated from src/*.tsx by scripts/generate-api-docs.mjs. Do not edit by hand.
window.KP_API = {
  "alerts.html": [
    {
      "name": "AlertProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "intent",
          "required": false,
          "type": "'neutral' | 'info' | 'success' | 'warning' | 'danger'"
        },
        {
          "name": "onDismiss",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "children",
          "required": true,
          "type": "ReactNode"
        }
      ],
      "source": "src/Alert.tsx"
    }
  ],
  "avatar.html": [
    {
      "name": "AvatarProps",
      "extends": "HTMLAttributes<HTMLSpanElement>",
      "props": [
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        },
        {
          "name": "tone",
          "required": false,
          "type": "'primary' | 'info'"
        },
        {
          "name": "status",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "statusVariant",
          "required": false,
          "type": "'online' | 'offline' | 'away'"
        },
        {
          "name": "showChevron",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "onStatusClick",
          "required": false,
          "type": "() => void"
        }
      ],
      "source": "src/Avatar.tsx"
    },
    {
      "name": "OrgAvatarProps",
      "extends": "HTMLAttributes<HTMLSpanElement>",
      "props": [
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        },
        {
          "name": "badge",
          "required": false,
          "type": "string"
        },
        {
          "name": "selected",
          "required": false,
          "type": "boolean"
        }
      ],
      "source": "src/Avatar.tsx"
    }
  ],
  "banner.html": [
    {
      "name": "BannerProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "intent",
          "required": false,
          "type": "'info' | 'warning' | 'success' | 'danger'"
        },
        {
          "name": "icon",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "onDismiss",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "children",
          "required": true,
          "type": "ReactNode"
        }
      ],
      "source": "src/Banner.tsx"
    }
  ],
  "bottom-sheet.html": [
    {
      "name": "BottomSheetProps",
      "extends": null,
      "props": [
        {
          "name": "open",
          "required": true,
          "type": "boolean"
        },
        {
          "name": "onClose",
          "required": true,
          "type": "() => void"
        },
        {
          "name": "children",
          "required": true,
          "type": "ReactNode"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/BottomSheet.tsx"
    }
  ],
  "button.html": [
    {
      "name": "ButtonProps",
      "extends": "ButtonHTMLAttributes<HTMLButtonElement>",
      "props": [
        {
          "name": "variant",
          "required": false,
          "type": "'primary' | 'secondary' | 'tertiary' | 'quaternary'"
        },
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        },
        {
          "name": "iconOnly",
          "required": false,
          "type": "boolean"
        }
      ],
      "source": "src/Button.tsx"
    }
  ],
  "icon-button.html": [
    {
      "name": "ButtonProps",
      "extends": "ButtonHTMLAttributes<HTMLButtonElement>",
      "props": [
        {
          "name": "variant",
          "required": false,
          "type": "'primary' | 'secondary' | 'tertiary' | 'quaternary'"
        },
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        },
        {
          "name": "iconOnly",
          "required": false,
          "type": "boolean"
        }
      ],
      "source": "src/Button.tsx"
    }
  ],
  "card.html": [
    {
      "name": "StackProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "gap",
          "required": false,
          "type": "number | string"
        }
      ],
      "source": "src/Card.tsx"
    }
  ],
  "checkbox.html": [
    {
      "name": "CheckboxProps",
      "extends": "Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>",
      "props": [
        {
          "name": "label",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "description",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        }
      ],
      "source": "src/Checkbox.tsx"
    }
  ],
  "dock.html": [
    {
      "name": "DockProps",
      "extends": null,
      "props": [
        {
          "name": "items",
          "required": true,
          "type": "DockItem[]"
        },
        {
          "name": "value",
          "required": true,
          "type": "string"
        },
        {
          "name": "onChange",
          "required": true,
          "type": "(id: string) => void"
        },
        {
          "name": "variant",
          "required": false,
          "type": "'surface' | 'gradient'"
        },
        {
          "name": "ctaLabel",
          "required": false,
          "type": "string"
        },
        {
          "name": "ctaIcon",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "onCtaClick",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/Dock.tsx"
    }
  ],
  "expiring-button.html": [
    {
      "name": "ExpiringButtonProps",
      "extends": "ButtonHTMLAttributes<HTMLButtonElement>",
      "props": [
        {
          "name": "durationMs",
          "required": true,
          "type": "number"
        },
        {
          "name": "intent",
          "required": false,
          "type": "'danger' | 'success' | 'neutral' | 'primary' | 'dark'"
        },
        {
          "name": "resetKey",
          "required": false,
          "type": "number | string"
        },
        {
          "name": "onExpire",
          "required": false,
          "type": "() => void"
        }
      ],
      "source": "src/ExpiringButton.tsx"
    }
  ],
  "feedback.html": [
    {
      "name": "ProgressProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "value",
          "required": true,
          "type": "number"
        }
      ],
      "source": "src/Feedback.tsx"
    }
  ],
  "floating-input.html": [
    {
      "name": "FloatingInputProps",
      "extends": "InputHTMLAttributes<HTMLInputElement>",
      "props": [
        {
          "name": "label",
          "required": true,
          "type": "ReactNode"
        },
        {
          "name": "hint",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "error",
          "required": false,
          "type": "ReactNode"
        }
      ],
      "source": "src/FloatingInput.tsx"
    }
  ],
  "multiselect.html": [
    {
      "name": "MultiselectProps",
      "extends": null,
      "props": [
        {
          "name": "label",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "options",
          "required": true,
          "type": "MultiselectOption[]"
        },
        {
          "name": "value",
          "required": true,
          "type": "string[]"
        },
        {
          "name": "onChange",
          "required": true,
          "type": "(next: string[]) => void"
        },
        {
          "name": "placeholder",
          "required": false,
          "type": "string"
        },
        {
          "name": "searchable",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/Multiselect.tsx"
    }
  ],
  "org-switcher.html": [
    {
      "name": "OrgSwitcherProps",
      "extends": null,
      "props": [
        {
          "name": "organizations",
          "required": true,
          "type": "OrgItem[]"
        },
        {
          "name": "value",
          "required": true,
          "type": "string"
        },
        {
          "name": "onChange",
          "required": true,
          "type": "(id: string) => void"
        },
        {
          "name": "addLabel",
          "required": false,
          "type": "string"
        },
        {
          "name": "onAdd",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/OrgSwitcher.tsx"
    }
  ],
  "otp.html": [
    {
      "name": "OtpInputProps",
      "extends": null,
      "props": [
        {
          "name": "length",
          "required": false,
          "type": "number"
        },
        {
          "name": "value",
          "required": true,
          "type": "string"
        },
        {
          "name": "onChange",
          "required": true,
          "type": "(value: string) => void"
        },
        {
          "name": "onComplete",
          "required": false,
          "type": "(value: string) => void"
        },
        {
          "name": "invalid",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "disabled",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "separatorAfter",
          "required": false,
          "type": "number"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/OtpInput.tsx"
    }
  ],
  "poptart.html": [
    {
      "name": "PoptartProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "intent",
          "required": false,
          "type": "'info' | 'warning' | 'danger' | 'success'"
        },
        {
          "name": "icon",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "spinning",
          "required": false,
          "type": "boolean"
        },
        {
          "name": "actionLabel",
          "required": false,
          "type": "string"
        },
        {
          "name": "onAction",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "onDismiss",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "children",
          "required": true,
          "type": "ReactNode"
        }
      ],
      "source": "src/Poptart.tsx"
    }
  ],
  "radio.html": [
    {
      "name": "RadioProps",
      "extends": "Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'>",
      "props": [
        {
          "name": "label",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "description",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        }
      ],
      "source": "src/Radio.tsx"
    }
  ],
  "rolling-number.html": [
    {
      "name": "RollingNumberProps",
      "extends": "HTMLAttributes<HTMLSpanElement>",
      "props": [
        {
          "name": "value",
          "required": true,
          "type": "number"
        },
        {
          "name": "decimals",
          "required": false,
          "type": "number"
        },
        {
          "name": "prefix",
          "required": false,
          "type": "string"
        },
        {
          "name": "suffix",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/RollingNumber.tsx"
    }
  ],
  "segmented-control.html": [
    {
      "name": "SegmentedControlProps",
      "extends": null,
      "props": [
        {
          "name": "items",
          "required": true,
          "type": "SegmentedControlItem[]"
        },
        {
          "name": "value",
          "required": true,
          "type": "string"
        },
        {
          "name": "onChange",
          "required": true,
          "type": "(value: string) => void"
        },
        {
          "name": "name",
          "required": false,
          "type": "string"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/SegmentedControl.tsx"
    }
  ],
  "select.html": [
    {
      "name": "SelectProps",
      "extends": "Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>",
      "props": [
        {
          "name": "label",
          "required": true,
          "type": "ReactNode"
        },
        {
          "name": "variant",
          "required": false,
          "type": "'filled' | 'surface' | 'soft'"
        },
        {
          "name": "size",
          "required": false,
          "type": "'sm' | 'md' | 'lg'"
        },
        {
          "name": "icon",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "error",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "hint",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "options",
          "required": false,
          "type": "SelectOption[]"
        }
      ],
      "source": "src/Select.tsx"
    }
  ],
  "slide-action.html": [
    {
      "name": "SlideActionProps",
      "extends": null,
      "props": [
        {
          "name": "label",
          "required": true,
          "type": "string"
        },
        {
          "name": "hint",
          "required": false,
          "type": "string"
        },
        {
          "name": "completeLabel",
          "required": false,
          "type": "string"
        },
        {
          "name": "completeHint",
          "required": false,
          "type": "string"
        },
        {
          "name": "threshold",
          "required": false,
          "type": "number"
        },
        {
          "name": "onComplete",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "onReset",
          "required": false,
          "type": "() => void"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/SlideAction.tsx"
    }
  ],
  "spotlight.html": [
    {
      "name": "SpotlightProps",
      "extends": null,
      "props": [
        {
          "name": "open",
          "required": true,
          "type": "boolean"
        },
        {
          "name": "onClose",
          "required": true,
          "type": "() => void"
        },
        {
          "name": "actions",
          "required": true,
          "type": "SpotlightAction[]"
        },
        {
          "name": "placeholder",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/Spotlight.tsx"
    }
  ],
  "switch.html": [
    {
      "name": "SwitchProps",
      "extends": "Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>",
      "props": [
        {
          "name": "label",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "description",
          "required": false,
          "type": "ReactNode"
        }
      ],
      "source": "src/Switch.tsx"
    }
  ],
  "tabs.html": [
    {
      "name": "TabsProps",
      "extends": null,
      "props": [
        {
          "name": "items",
          "required": true,
          "type": "TabItem[]"
        },
        {
          "name": "value",
          "required": true,
          "type": "string"
        },
        {
          "name": "onChange",
          "required": true,
          "type": "(value: string) => void"
        },
        {
          "name": "className",
          "required": false,
          "type": "string"
        }
      ],
      "source": "src/Tabs.tsx"
    }
  ],
  "text-input.html": [
    {
      "name": "TextInputProps",
      "extends": "InputHTMLAttributes<HTMLInputElement>",
      "props": [
        {
          "name": "label",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "hint",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "error",
          "required": false,
          "type": "ReactNode"
        }
      ],
      "source": "src/TextInput.tsx"
    }
  ],
  "textarea.html": [
    {
      "name": "TextareaProps",
      "extends": "TextareaHTMLAttributes<HTMLTextAreaElement>",
      "props": [
        {
          "name": "label",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "hint",
          "required": false,
          "type": "ReactNode"
        },
        {
          "name": "error",
          "required": false,
          "type": "ReactNode"
        }
      ],
      "source": "src/Textarea.tsx"
    }
  ],
  "timeline.html": [
    {
      "name": "TimelineProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "items",
          "required": true,
          "type": "TimelineItem[]"
        },
        {
          "name": "line",
          "required": false,
          "type": "'dotted' | 'solid'"
        }
      ],
      "source": "src/Timeline.tsx"
    }
  ],
  "toolbar.html": [
    {
      "name": "ToolbarProps",
      "extends": "HTMLAttributes<HTMLDivElement>",
      "props": [
        {
          "name": "orientation",
          "required": false,
          "type": "'vertical' | 'horizontal'"
        },
        {
          "name": "children",
          "required": true,
          "type": "ReactNode"
        }
      ],
      "source": "src/Toolbar.tsx"
    },
    {
      "name": "ToolbarButtonProps",
      "extends": "ButtonHTMLAttributes<HTMLButtonElement>",
      "props": [
        {
          "name": "active",
          "required": false,
          "type": "boolean"
        }
      ],
      "source": "src/Toolbar.tsx"
    }
  ]
};
