import json
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path
from urllib.request import Request, urlopen
import network


class PersistenceTests(unittest.TestCase):
    def test_storage_and_protected_http_save(self):
        with tempfile.TemporaryDirectory() as temp:
            network.STATE_PATH = Path(temp) / "state.sqlite3"
            state = dict(
                name="Synthetic network", alias={}, seen={}, kids=[], logs=[],
                removed=["02:00:00:00:00:01"],
                rules=[dict(domain=f"blocked{i}.example", ids=[], action="block") for i in range(397)],
                catalogue={"Example": {"manual": ["example.org"], "group": {
                    "ids": ["02:00:00:00:00:02"], "all": False, "period": "always"}}},
            )
            network.session.clear()
            network.session.update(uid="router-a", sid="test-session", call=None, last=time.monotonic())
            address = network.start_server((0,)).split("/#")[0]
            def send(payload):
                req = Request(address+"/api", data=json.dumps(payload).encode(),
                              headers={"Origin":address,"X-Key":network.KEY,"Content-Type":"application/json"})
                with urlopen(req, timeout=5) as response:
                    return json.load(response)
            self.assertIsNone(network.state_read("router-a"))
            self.assertTrue("error" in send({"op":"saveLocalState","sid":"wrong","state":state}))
            self.assertIsNone(network.state_read("router-a"))
            self.assertTrue(send({"op":"saveLocalState","sid":"test-session","state":state})["saved"])
            self.assertEqual(network.state_read("router-a"),state)
            self.assertIsNone(network.state_read("router-b"))
            rejected = {**state,"password":"do-not-persist"}
            self.assertIn("error",send({"op":"saveLocalState","sid":"test-session","state":rejected}))
            self.assertEqual(network.state_read("router-a"),state)
            # A separate Python process, not merely an in-memory object, reads the committed database.
            check = subprocess.check_output([sys.executable,"-X","utf8","-c",
                "import network,json,sys; from pathlib import Path; network.STATE_PATH=Path(sys.argv[1]); "
                "print(json.dumps(network.state_read('router-a')))",str(network.STATE_PATH)], cwd=Path(__file__).parent)
            self.assertEqual(json.loads(check),state)
            network.session.clear()


if __name__ == "__main__":
    unittest.main()
