# Chili3D for Pinokio

[![Install with Pinokio](https://badges.pinokio.co/install.svg)](https://pinokio.co/resolve?url=https://github.com/cocktailpeanut/chili3d.pinokio)

Run Chili3D locally to draw sketches, create parametric solids, and import or export CAD files such as STEP and STL. Geometry runs in your browser. The optional AI assistant uses the provider and API key you choose in the editor. [Chili3D project](https://github.com/xiangechen/chili3d)

## Run the editor

1. Click **Install with Pinokio** above and add the launcher if prompted. Open **Chili3D** in Pinokio and select **Install**. Pinokio uses its bundled Node.js 24 and npm to build the editor and its plugins. The first install needs an internet connection.
2. Select **Start**. **Open Web UI** opens the editor when the local server is ready. Use a browser with WebAssembly and WebGL 2 support.
3. Create a document or import a model. Saved documents belong to the browser profile and site address you used. Export files you want to keep across profiles or port changes.

Stop the server in Pinokio to see the maintenance actions. **Update** pulls the latest Chili3D changes and rebuilds the app. It also updates the launcher when its Git branch tracks a remote. **Reset** removes the installed `app/` directory, including local changes to that checkout. Select **Install** to rebuild it.

## Open a model from code

Chili3D accepts a model URL in the editor’s `url` query parameter. Use a direct URL ending in a supported file extension. The model host must allow the browser to fetch it. These examples use a small BREP fixture from Chili3D. Copy the running **Open Web UI** address for the base URL.

**JavaScript** — Run this in the editor’s browser console to open the model in the current tab.

```js
const editor = new URL("/", location.origin)
editor.searchParams.set("url", "https://raw.githubusercontent.com/xiangechen/chili3d/main/packages/wasm/test/models/edgeWire.brep")
location.assign(editor)
```

Chili3D 0.8.0 loads both bundled plugins on a normal launch. When opening a model through a query string, add these lines before `location.assign(editor)` if you also want the Macro and Visual Programming plugins.

```js
editor.searchParams.append("plugin", new URL("/plugins/macro", editor).href)
editor.searchParams.append("plugin", new URL("/plugins/visual-programming", editor).href)
```

**Python** — Open the model in your default browser.

```python
from urllib.parse import urlencode
import webbrowser

base = input("Open Web UI address: ").strip().rstrip("/")
model = "https://raw.githubusercontent.com/xiangechen/chili3d/main/packages/wasm/test/models/edgeWire.brep"
webbrowser.open(f"{base}/?{urlencode({'url': model})}")
```

**curl** — Replace `BASE_URL` with the running address. This prints the model-opening URL and checks that the editor page is available. Open the printed URL in a browser to perform the import.

```sh
curl --fail --silent --show-error --head --get "BASE_URL/" --data-urlencode "url=https://raw.githubusercontent.com/xiangechen/chili3d/main/packages/wasm/test/models/edgeWire.brep" --write-out "%{url_effective}\n"
```

The local HTTP server serves the editor and its assets. For programmatic modeling inside an open document, upstream also supports an optional WebSocket bridge to a separate MCP server. [Upstream API and bridge overview](https://github.com/xiangechen/chili3d#ai-native-modeling)

## License

The launcher uses the GNU Affero General Public License v3.0. [License](LICENSE)

The launcher icon comes from Chili3D. [Original icon](https://github.com/xiangechen/chili3d/blob/main/public/icons/icon-192.png) · [Upstream license](https://github.com/xiangechen/chili3d/blob/main/LICENSE)
