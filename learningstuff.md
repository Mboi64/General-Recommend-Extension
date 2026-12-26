### This page is for me to take down notes on specific things do

`Manifest.json`:
- `host_permissions`
    - Tells which sites the extension is allowed to access 
    - Best used when I want to call an API (there is a chance the browser 
    would block the page from reading it)
    
    Ex: "host_permissions": ["https://api.example.com/*"]
    - /* represents every thing after the domain name

- `chrome.storage` 
    - Local storage system from chrome
    - Its asynchronous (so use `await` when storing)
    - `chrome.storage.sync` syncs acress the user's singed-in browser

