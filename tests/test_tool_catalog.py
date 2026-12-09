"""Source-level regression checks for the static Toolwise Daily catalog.

Run from the repository root with:
    python -m unittest discover -s tests -v
"""
from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")


class ToolCatalogTests(unittest.TestCase):
    def test_catalog_keeps_all_50_existing_tools(self):
        match = re.search(r"const tools = \[(.*?)\n\];", HTML, re.S)
        self.assertIsNotNone(match, "Tool catalog declaration was not found")
        entries = re.findall(r'^\["[^"]+","[^"]+","[^"]+"\]', match.group(1), re.M)
        self.assertEqual(len(entries), 50, "Existing 50-tool catalog must be preserved")

    def test_tool_cards_are_keyboard_focusable(self):
        self.assertIn('role="button" tabindex="0"', HTML)

    def test_enter_and_space_activate_tool_cards(self):
        self.assertRegex(
            HTML,
            r'e\.key==="Enter"\|\|e\.key===" "',
            "Tool cards must activate with Enter and Space",
        )

    def test_keyboard_activation_prevents_page_scroll(self):
        self.assertIn("e.preventDefault();openTool(c.dataset.name)", HTML)


if __name__ == "__main__":
    unittest.main()
