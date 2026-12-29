"""Tests for refresh-bears-analytics.py — no-op preservation and validation."""
import importlib.util
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("refresh", Path(__file__).with_name("refresh-bears-analytics.py"))
refresh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refresh)

def _valid(season=2026):
    return {"season":season,"source":"nflverse","retrievedAt":"2026-12-01T00:00:00+00:00",
            "roster":[{"id":"X"}],"players":[{"id":"X"}],
            "games":[{"id":"g1","final":True}],"matchupTeams":[{"id":"CHI"}],
            "teamIdentity":{},"defense":{},"redzone":{}}

class ValidateTests(unittest.TestCase):
    def test_rejects_wrong_season(self):
        data = _valid(season=2025)
        with self.assertRaises(ValueError):
            refresh.validate(data, 2026, None)

    def test_rejects_missing_required_key(self):
        data = _valid()
        del data["roster"]
        with self.assertRaises(ValueError):
            refresh.validate(data, 2026, None)

    def test_rejects_removed_game(self):
        data = _valid()
        old = {"games": [{"id": "g2", "final": True}]}
        with self.assertRaises(ValueError):
            refresh.validate(data, 2026, old)

    def test_rejects_unfinalizing_game(self):
        data = dict(_valid(), games=[{"id":"g1","final":False}])
        old = {"games": [{"id":"g1","final":True}]}
        with self.assertRaises(ValueError):
            refresh.validate(data, 2026, old)

    def test_rejects_depth_chart_disappearance(self):
        data = _valid()
        old = {"depthChart": [{"position":"QB"}]}
        with self.assertRaises(ValueError):
            refresh.validate(data, 2026, old)

    def test_accepts_valid_data(self):
        refresh.validate(_valid(), 2026, None)

class RefreshMainTests(unittest.TestCase):
    def _run(self, old_data, new_data):
        path = Path("public/data/bears-intelligence/2026.json")
        path.parent.mkdir(parents=True, exist_ok=True)
        original_text = json.dumps(old_data, ensure_ascii=False)
        path.write_text(original_text, encoding="utf-8")
        original_bytes = path.read_bytes()
        def fake_build(cmd, **kwargs):
            path.write_text(json.dumps(new_data, ensure_ascii=False), encoding="utf-8")
        with patch.object(refresh.subprocess, "run", side_effect=fake_build), \
             patch.object(sys, "argv", ["refresh"]):
            refresh.main()
        return path, original_bytes

    def test_noop_preserves_original_bytes(self):
        old = _valid()
        new = dict(old, retrievedAt="2026-12-28T12:00:00+00:00")
        cwd = Path.cwd()
        with tempfile.TemporaryDirectory() as temp:
            try:
                os.chdir(temp)
                path, original_bytes = self._run(old, new)
                self.assertEqual(path.read_bytes(), original_bytes)
            finally:
                os.chdir(cwd)

    def test_meaningful_change_updates_file(self):
        old = _valid()
        new = dict(old, retrievedAt="2026-12-28T12:00:00+00:00",
                   players=[{"id":"X"},{"id":"Y"}])
        cwd = Path.cwd()
        with tempfile.TemporaryDirectory() as temp:
            try:
                os.chdir(temp)
                path, original_bytes = self._run(old, new)
                self.assertNotEqual(path.read_bytes(), original_bytes)
            finally:
                os.chdir(cwd)

    def test_validation_failure_restores_original(self):
        old = _valid()
        broken = {"season":2026,"source":"nflverse"}
        cwd = Path.cwd()
        with tempfile.TemporaryDirectory() as temp:
            try:
                os.chdir(temp)
                path = Path("public/data/bears-intelligence/2026.json")
                path.parent.mkdir(parents=True, exist_ok=True)
                original_bytes = json.dumps(old, ensure_ascii=False).encode("utf-8")
                path.write_bytes(original_bytes)
                def fake_build(cmd, **kwargs):
                    path.write_text(json.dumps(broken, ensure_ascii=False), encoding="utf-8")
                with patch.object(refresh.subprocess, "run", side_effect=fake_build), \
                     patch.object(sys, "argv", ["refresh"]):
                    with self.assertRaises(ValueError):
                        refresh.main()
                self.assertEqual(path.read_bytes(), original_bytes)
            finally:
                os.chdir(cwd)

if __name__ == "__main__":
    unittest.main()
