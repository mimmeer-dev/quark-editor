import { javascript } from '@codemirror/lang-javascript';
import { markdown } from '@codemirror/lang-markdown';
import * as mdExtensions from '@lezer/markdown';
import { languages } from "@codemirror/language-data";

export const languageMap = new Map()

languageMap.set("md", markdown({
    extensions: [mdExtensions.GFM, mdExtensions.Emoji],
    codeLanguages: languages
}))
languageMap.set("js", javascript())
