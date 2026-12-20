import unittest
from update_check import select_release
def release(tag,pre=False,draft=False):
    return dict(tag_name=tag,prerelease=pre,draft=draft)
class UpdateCheck(unittest.TestCase):
    def test_numeric(self):
        self.assertEqual(select_release([release("v1.9.9"),release("v1.10.0")],"1.9.0")["latest"],"v1.10.0")
    def test_ignore_unstable(self):
        self.assertEqual(select_release([release("v2.0.0",True),release("v3.0.0",draft=True),release("v1.8.0")])["status"],"current")
    def test_no_stable(self):
        self.assertEqual(select_release([release("v2.0.0",True)])["status"],"no_stable")
    def test_dev_upgrade(self):
        self.assertEqual(select_release([release("v1.9.0")],"1.9.0-dev")["status"],"available")
    def test_invalid(self):
        self.assertEqual(select_release([release("https://evil.example"),release("v1.9.0-rc")])["status"],"no_stable")
    def test_url_fixed(self):
        r=release("v1.10.0");r["html_url"]="https://evil.example"
        self.assertEqual(select_release([r])["url"],"https://github.com/MiroR007/Miro-Network-Pro/releases/tag/v1.10.0")
    def test_same_version(self):
        self.assertEqual(select_release([release("v1.9.0")],"1.9.0")["status"],"current")
    def test_download_requires_assets(self):
        r=release("v1.10.0")
        r["assets"]=[{"name":"Miro-Network-Pro-Setup-1.10.0.exe","browser_download_url":"https://evil.example"}]
        self.assertFalse(select_release([r])["download"])
        r["assets"].append({"name":"Miro-Network-Pro-Setup-1.10.0.exe.sha256"})
        self.assertTrue(select_release([r])["download"])
        self.assertEqual(select_release([r])["url"],"https://github.com/MiroR007/Miro-Network-Pro/releases/tag/v1.10.0")
if __name__=="__main__":unittest.main()
