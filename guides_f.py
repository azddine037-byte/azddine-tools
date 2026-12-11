# -*- coding: utf-8 -*-
"""Guides kept as hand-written HTML.

The page body and its JSON-LD live in static/ and are passed through as they are;
the entry here exists so the guides index card, the counts and the sitemap stay generated.
"""
import json, os

_HERE = os.path.dirname(os.path.abspath(__file__))
GUIDES_F = [json.load(open(os.path.join(_HERE, "static", "guide-script-writing.json"), encoding="utf-8"))]
