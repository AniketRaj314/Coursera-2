# Confusion coursework app

Use Node.js 22.22.2 (`nvm use`) and Yarn Classic 1.22.19.

```sh
yarn install --frozen-lockfile
yarn start
yarn test
yarn build
yarn preview
```

Vite serves development on localhost:3000 and writes production files to
`build/`. No legacy OpenSSL flag is needed. Static hosting should serve
`index.html` for application routes such as `/home`, `/menu` and `/contactus`.

The coursework still expects its existing API at `http://localhost:3001/`.
The automated tests supply local fixture responses; they do not require or
modify a running backend. Start the coursework API separately to use its
live data, images, comments and feedback forms.

The security migration removes Create React App and the old
react-animation-components package, including its bundled Jest 21 tooling.
The associated fade/stagger effects are removed. Bootstrap remains on the
patched 4.6 release line; social links use standard Bootstrap button styles.
React 16, routing, Redux and the coursework content remain in place.
