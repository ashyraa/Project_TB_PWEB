tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "surface-container-low": "#f2f4f6",
                "on-primary-fixed": "#131b2e",
                "primary-fixed-dim": "#bec6e0",
                "on-primary": "#ffffff",
                "background": "#f7f9fb",
                "tertiary-fixed-dim": "#b7c8e1",
                "on-tertiary": "#ffffff",
                "on-secondary-fixed-variant": "#004395",
                "on-secondary": "#ffffff",
                "on-primary-container": "#7c839b",
                "on-error-container": "#93000a",
                "on-background": "#191c1e",
                "surface-container-high": "#e6e8ea",
                "on-tertiary-fixed-variant": "#38485d",
                "on-tertiary-container": "#75859d",
                "on-primary-fixed-variant": "#3f465c",
                "surface-container": "#eceef0",
                "primary-container": "#131b2e",
                "tertiary-container": "#0b1c30",
                "tertiary-fixed": "#d3e4fe",
                "surface-container-lowest": "#ffffff",
                "surface-tint": "#565e74",
                "secondary-container": "#2170e4",
                "surface-container-highest": "#e0e3e5",
                "inverse-primary": "#bec6e0",
                "surface": "#f7f9fb",
                "outline-variant": "#c6c6cd",
                "on-error": "#ffffff",
                "primary-fixed": "#dae2fd",
                "outline": "#76777d",
                "error-container": "#ffdad6",
                "secondary-fixed": "#d8e2ff",
                "secondary": "#0058be",
                "inverse-on-surface": "#eff1f3",
                "surface-variant": "#e0e3e5",
                "error": "#ba1a1a",
                "secondary-fixed-dim": "#adc6ff",
                "surface-bright": "#f7f9fb",
                "surface-dim": "#d8dadc",
                "primary": "#000000",
                "on-secondary-container": "#fefcff",
                "inverse-surface": "#2d3133",
                "on-surface-variant": "#45464d",
                "on-surface": "#191c1e",
                "on-tertiary-fixed": "#0b1c30",
                "on-secondary-fixed": "#001a42",
                "tertiary": "#000000"
            },
            "borderRadius": {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
            },
            "spacing": {
                "sidebar-width": "260px",
                "stack-lg": "24px",
                "gutter": "16px",
                "stack-sm": "4px",
                "stack-md": "12px",
                "container-padding": "24px",
                "base": "8px"
            },
            "fontFamily": {
                "body-lg": ["Inter"],
                "label-md": ["Inter"],
                "body-md": ["Inter"],
                "display-md": ["Inter"],
                "display-lg": ["Inter"]
            },
            "fontSize": {
                "body-lg": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
                "label-md": ["12px", { "lineHeight": "1.2", "letterSpacing": "0.02em", "fontWeight": "600" }],
                "body-md": ["14px", { "lineHeight": "1.5", "fontWeight": "400" }],
                "display-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
                "display-lg": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }]
            }
        }
    }
}