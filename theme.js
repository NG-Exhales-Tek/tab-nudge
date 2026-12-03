chrome.storage.local.get('settings').then(({settings={}})=>{document.documentElement.dataset.theme=settings.theme||'system';});
