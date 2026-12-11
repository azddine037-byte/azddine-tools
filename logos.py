# -*- coding: utf-8 -*-
"""Inline SVG platform marks, drawn here in each platform's brand colour.

Nothing is copied from a logo file: these are simple geometric marks drawn for
this site, used only to tag which platform a tool is written for.
"""

W = '<svg class="pico" viewBox="0 0 24 24" width="%d" height="%d" role="img" aria-label="%s" focusable="false">%s</svg>'

YOUTUBE = ('<rect x="1.5" y="4.6" width="21" height="14.8" rx="4.6" fill="#FF0000"/>'
           '<path d="M10.1 9.1l5.4 2.9-5.4 2.9z" fill="#FFFFFF"/>')
TIKTOK = ('<path d="M15.1 3h-2.6v12.2a2.35 2.35 0 1 1-1.95-2.32v-2.6A4.95 4.95 0 1 0 15.1 15V8.9a6.1 6.1 0 0 0 3.4 1.05v-2.6A3.6 3.6 0 0 1 15.1 3z" fill="#FE2C55"/>'
          '<path d="M14.5 3.6h-2.6v12.2a2.35 2.35 0 1 1-1.95-2.32v-2.6a4.95 4.95 0 1 0 4.55 4.92V9.5a6.1 6.1 0 0 0 3.4 1.05V7.95a3.6 3.6 0 0 1-3.4-3.6z" fill="#25F4EE" opacity=".85"/>')
INSTAGRAM = ('<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.4" fill="none" stroke="#E1306C" stroke-width="2"/>'
             '<circle cx="12" cy="12" r="4.2" fill="none" stroke="#E1306C" stroke-width="2"/>'
             '<circle cx="17.3" cy="6.8" r="1.25" fill="#E1306C"/>')
FACEBOOK = ('<circle cx="12" cy="12" r="10.6" fill="#1877F2"/>'
            '<path d="M13.6 21.2v-6.7h2.2l.35-2.6h-2.55V10.2c0-.75.2-1.25 1.3-1.25h1.4V6.6c-.24-.03-1.05-.1-2-.1-2 0-3.35 1.2-3.35 3.45v1.95H8.6v2.6h2.3v6.7z" fill="#FFFFFF"/>')
X = ('<path d="M17.6 3h3.05l-6.65 7.6L21.9 21h-6.1l-4.3-5.6L6.5 21H3.45l7.1-8.1L2.2 3h6.25l3.9 5.15z" fill="#EAF3EE"/>')
LINKEDIN = ('<rect x="2.4" y="2.4" width="19.2" height="19.2" rx="3.2" fill="#0A66C2"/>'
            '<path d="M7.3 9.5h2.5v8.2H7.3zm1.25-3.9a1.45 1.45 0 1 1 0 2.9 1.45 1.45 0 0 1 0-2.9zM12 9.5h2.4v1.15c.35-.65 1.25-1.35 2.55-1.35 1.9 0 2.85 1.2 2.85 3.35v5.05h-2.5v-4.5c0-1.05-.35-1.75-1.3-1.75-.85 0-1.35.55-1.55 1.1-.08.2-.1.45-.1.7v4.45H12z" fill="#FFFFFF"/>')

MARKS = {
    "yt": ("YouTube", YOUTUBE),
    "tt": ("TikTok", TIKTOK),
    "ig": ("Instagram", INSTAGRAM),
    "fb": ("Facebook", FACEBOOK),
    "x": ("X", X),
    "li": ("LinkedIn", LINKEDIN),
}

def icon(key, size=18):
    name, body = MARKS[key]
    return W % (size, size, name, body)

def row(keys, size=16):
    return "".join(icon(k, size) for k in keys)
