// ==UserScript==
// @name         LinuxDo 收藏夹
// @namespace    https://linux.do/
// @version      1.0.32
// @description  自定义收藏夹功能
// @note         基于 eamooooon 的 LinuxDo-Favs 1.0.9，接续 1.0.23-enhanced 修改版。
// @author       eamooooon
// @maintainer   Acetab
// @homepageURL  https://github.com/Acetab/LinuxDo-Favs-Enhanced
// @updateURL    https://raw.githubusercontent.com/Acetab/LinuxDo-Favs-Enhanced/main/linux-do-favorites.user.js
// @downloadURL  https://raw.githubusercontent.com/Acetab/LinuxDo-Favs-Enhanced/main/linux-do-favorites.user.js
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAApUSURBVHhe5Vt5bBTXGV8DItwEGm5IyEUPoIQjByo2mEqtCAkYg4FWJCRVRQlKGqnlShuFSoEUiUIEtBFUoaQqYK6EKxACSmhT/jACJRxpCg4NNN5dg727c+28mb38q35vdtz1rCHGxief9Mnjmfe+9/t973vfezvzns/XyGLb9sNCiCLDMFZGo9G90Wi0RAhRatt20LKsMJXXvMdnLMOyrMO6XnutQXKEEHmmaa4VQpxLJBJJZEhVVRVUVUUgEMCVK1ek8pr3+CxTWJc20rbyaNvbWIsRwzD6RqPRJZZlnc8kceHC59i2bTuWL38Fs2fPwcSJkzBq1GgMG/YdPPDAQ1J5zXt8xjIsyzqsmym0zTbYlrf9ZpNgMNjHNM2V8Xi80gVaUlKCFSt+h/z8yRg0aAi6deuBLl26oUePu9G7dx/07dsf/foNQP/+A6Xymvf4jGVYlnVYlzZoq6TkVLUj4vFYJdtk2148TSq6ri+ybbvcARXHjh3FmDr1afTp0w+dO3dF7973YMCAQRg8+N56KevSBm3RJm2zDbZFicViQWLw4mp0CYVC3zVN84TbIzt37sSECXno2rU7evbshYEDB2eRaajSJm2zjdzcPNmmK0KIj4nJi7NRJBKJzI/H4wYb/uyzsygomCFB9er1rSzQjaVsi22ybWJIR6BBbF68t1VUVf2D6/UNGzbKEOVY9QJsKmXbxEAsrui6vsaLu8ECoJ2macVsQFU1zJ//HDp16iKT15Ah92UBaypl28RALMSkaZp0QhprOy+Pekma/H4avnr1KiZOzJcNesE0txITsRFj2gnE3HAnKIois82lS6UYPXqsHHvN2es3UmIiNmIsLS2VTiB2L59bkkgkIsc8V2s03L17zxZJ3lViI0ZiJWYKOXh51Ukikci8tAEZWi21573qRgIxE3uawzwvv5uKqqoPmaYpWNlNeK2BvKvE6iTG56UDyIWcvDxvKKqqnmTFjRv/2CITXl2V2MmBQk5enrVKOBz+BSucPXtWzrGcZryGW4sSOzmQC4XcvHxriKqqvaLRaCiVSslVFhcarSn0vUrs5FBQUAhyIjdy9PKulnA4vIqe2rRpM7gE6NKlu0worVnJgVw2b94so0BRlJVe3lJUVe1tGIYai8Wwfv0GvPTSL7Fs2XIsXbqsVSs5kAs5kRs5kquXPxc8i9Me4psY6a22JOREbhRN035dgzyXjJFI5CIL8dVUW1ZyJNcay+RwOPwDPuCPCW+FtqbkSK7kXO2ASCTyJkPDW7itaprrOjf8cxRF+TyZTGYVbKtKruRM7sz+D2qaljIMI6tgW1VyJWdypwOK7qTwdzXNuYjT3xt3qgMURVnFCHj3TnUAuTMCTnGd7C3Q1pWcyZ0OuMwPDd4CbV3JWdO0LzkEym3bzirQYpWLNdFwvGnO5YyAsBAiq0CLVJIPhxE6shdqA6dtcib3VuUALZ5E+PRJ+KePRaT0C6hW/SOh2gGtaQhoiRSurV6Csrx7UbFpNbSq+s9elmXxrxwCrSIJanYMkX9fQGDWeARmPIrAvMlQyv4L1axf9FYnwdYyDWop4PrG1+F/ciQCc3PhnzICldveqncUVE+DrWIhJCwoV79C4KcTEZj1BAJzJiBQ+BiCP58KtbICajSaXecbNHMh1LKXwpoGfvKs2Lpe9rokn1YZBfu3y+dyhvDWvYlmLoWb/8cQpzRTyHGuJZLQkpAhz6THzK/4v0bw+R/LXs90QKBgHMpfLIIaCUONJZzyrJeskvVoT+YIPXvKrP4x1BJ+DjOZKV99ici5Mwj/40PZqxVb3sT1Nb/BtVcXIrhgGgIzH69J3tWZTyD4QiGuvbYI19e+iop31iN0sBjhfx5H5MKnUK5clg7kZ323vRo/h5v1hQjDW9io3L4J/qdHy+zunzYa/qnfl8nO/9Qo+X9Wz3vVrcfyrMf608Y49wvGIXRolxMN6XZrvBBp9ldiui6TXMXba+GfMtyZ5rwEb1lzESh8XDqicvdfoNnxGjkizdV5JdYiXooyJFNA5a4tshcZ1pJEFrE66NzcdM+PRejoe1kJstaXoi3itbiuyzk99P5u+KePccKeZLwEb6ZcHxSMk1Nl+JNjWeSptb4Wp7gfRlRFgWIkoQhAMZtYBcAArTx5CmVzn4S/8NaGg79gPPzPFiJ07qK0k2mXnMiNkvVhhMLPRZqma5Ydg3XhDcROLUDs9MJm0filJTC3T0b5T8YgUFS3KPAX5eLaM6Mg9k9B/OLSmjZPLZCcyI0ca/00RnE/jop/rQN2+IA9zaS7fcCHPiivfBtlBZOyyNamZQX50FfeL+vJ+pn2dvgcTjf7OErhp2PdiIbseAqJExOcyvvbN70eaA8cykHFokfgL5yYRbY2LZsxCeFfDQeOeDDv8SHx9wkgJ3K76edxiqo6GyT08jPAvo7Ae83ghIM5SO26C8F542Voe8nWpv5Zebj2s0eBfR2AA+0cO8S+r6PDpS4bJFxxt8iIC793wml/2mBT6WEfYm/fDf/MvFqJclhkOWa283/ib12B93MczLt9DgcZ+nXcIkOpqKh42DSFsBJA/OS0tBNqAdpY+oEP0TWD5LiuJliUi7Lp+bj23GNQfjtMRgf/d4lTOQysP/WR9YmZ2MnhljdJUSorK5+h5ww9jOTxkU2bDz5gAhzmJMDZToLjX/W1B5Ha0xE45kOyuLMsIyNihpMoZSJ8/X7gkE9iJnbKLW+Tc8XdKKmHLiN15L6mcYKbAF94BF8/9UOZBMOLv+eE9lGffIZ97Z0wP+pDbGsPhF4eKZ3A8pGXh6Lqo6ESc5p8/TZKuqJpzlZZ/foXSB0Z2vhOOJSDVHEnOcYrFo6G/edeTkgfvkG7vH/YB+ute3D92WEonzMCut9JelpDt8pSuGQ0DGeztB76D5LHRjVuYjyUg8Rfu8NcO9Dpbe+0Vqu2Aw74kPxoLEIHdgIxwLCs27NZmkJDuq7L7fKGriB+cobjhMaaIjmNkbg7nd1MiUEmvBkwos7WWD0aLcaKFbeHfKbounNgwkpyilztrBPkkKgD0Nuu7Zy2990lsRCTJK+rDRvz3ySaFplv2c6RGT14GokT+Q6Qd5vKEe2ctrjCO5EvMchOseMGsXnxNorwgJIQzqEpOwlES99B8tgIxxF72StciHiBN1Bpk7b3+GRbbJNtU4RpnmiyQ1OZYpr6ImHF5LE5/tIyS7ci8fGE6nEpe2pfA/IE69JGOt/QNttgW+leDxKDF1eTCg8vWpa5UljOwclEFRANnIT96WIkj48C9nf4/68y9iAJyTW6R3mPz9K97OSWDtIGbdEmbcset+KVbLPZD05mCo+zCiGWmMI67+4zTaQAs+IczEtbYJ95EYlPfoTk8eGoOjIAVYd6Age7SOU17/EZy7As67AubUhb3PcvrPNCtLCjs7WIPDwthFgXNcU5zUzWODydSgFxS0VML4OtXJbKa97js0xhXdoQIrquxR+evpFkHJ9fZRjRvbohSlTDKlX1WDCi22Eqr3mPz1iGZZvq+Pz/AEZOLr9cUweZAAAAAElFTkSuQmCC
// @match        https://linux.do/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(function() {
    'use strict';

    const STORAGE_KEY = 'linux_do_favorites';
    const FOLDERS_KEY = 'linux_do_folders';
    const THEME_KEY = 'linux_do_theme';
    const MODE_KEY = 'linux_do_mode';
    const GITHUB_TOKEN_KEY = 'linux_do_github_token';
    const GIST_ID_KEY = 'linux_do_gist_id';
    const BUTTON_POS_KEY = 'linux_do_button_position';
    const DISPLAY_MODE_KEY = 'linux_do_display_mode';
    const CONTENT_PREVIEW_MODE_KEY = 'linux_do_content_preview_mode';
    const AUTO_SYNC_KEY = 'linux_do_auto_sync';
    const LAST_AUTO_SYNC_KEY = 'linux_do_last_auto_sync';
    const LAST_SYNC_AT_KEY = 'linux_do_last_sync_at';
    const MERGE_IMPORT_KEY = 'linux_do_merge_import';
    const PANEL_PAGE_SIZE_KEY = 'linux_do_panel_page_size';
    const PANEL_SORT_ORDER_KEY = 'linux_do_panel_sort_order';
    const CATEGORY_ORDER_KEY = 'linux_do_category_order';
    const SCHEMA_VERSION = 1;
    const AUTO_SYNC_INTERVAL = 24 * 60 * 60 * 1000;
    const CONTENT_STATUS_CHECK_INTERVAL = 7 * 24 * 60 * 60 * 1000;
    const CONTENT_STATUS_CHECK_BATCH_SIZE = 8;
    const CONTENT_STATUS_CHECK_CONCURRENCY = 2;
    const CONTENT_STATUS_CHECK_DELAY_MS = 250;
    const PANEL_PAGE_SIZES = [20, 50, 100];
    const PANEL_SORT_ORDERS = ['desc', 'asc'];
    const DISPLAY_MODES = ['system', 'light', 'dark'];
    const CONTENT_PREVIEW_MODES = ['none', 'all', 'replies'];
    const FAVORITE_HOVER_DELAY = 800;

    const defaultFolders = ['默认收藏'];
    const DELETED_VIEW_KEY = '__ld_fav_deleted__';

    const themes = {
        'red': { name: '红色', color: '#dc2626' },
        'orange': { name: '橙红色', color: '#e5573c' },
        'amber': { name: '琥珀色', color: '#d97706' },
        'lime': { name: '草绿色', color: '#65a30d' },
        'green': { name: '绿色', color: '#22c55e' },
        'teal': { name: '青色', color: '#14b8a6' },
        'cyan': { name: '青蓝色', color: '#0891b2' },
        'blue': { name: '蓝色', color: '#3b82f6' },
        'indigo': { name: '靛蓝色', color: '#4f46e5' },
        'purple': { name: '紫色', color: '#a855f7' },
        'pink': { name: '粉色', color: '#ec4899' },
        'slate': { name: '灰蓝色', color: '#64748b' }
    };

    function getTheme() {
        return GM_getValue(THEME_KEY, 'orange');
    }

    function saveTheme(theme) {
        GM_setValue(THEME_KEY, theme);
    }

    function getMode() {
        return GM_getValue(MODE_KEY, 'default');
    }

    function saveMode(mode) {
        GM_setValue(MODE_KEY, mode);
    }

    function getDisplayMode() {
        const mode = GM_getValue(DISPLAY_MODE_KEY, 'system');
        return DISPLAY_MODES.includes(mode) ? mode : 'system';
    }

    function saveDisplayMode(mode) {
        if (DISPLAY_MODES.includes(mode)) GM_setValue(DISPLAY_MODE_KEY, mode);
    }

    function getContentPreviewMode() {
        const mode = GM_getValue(CONTENT_PREVIEW_MODE_KEY, 'all');
        return CONTENT_PREVIEW_MODES.includes(mode) ? mode : 'all';
    }

    function saveContentPreviewMode(mode) {
        if (CONTENT_PREVIEW_MODES.includes(mode)) GM_setValue(CONTENT_PREVIEW_MODE_KEY, mode);
    }

    function captureSitePalette() {
        if (!document.body) return;

        const properties = ['primary', 'primary-medium', 'primary-low', 'secondary', 'highlight-low', 'danger'];
        const colors = {};
        const probe = document.createElement('span');
        probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;';
        document.body.appendChild(probe);

        properties.forEach(property => {
            probe.style.color = `var(--${property})`;
            colors[property] = getComputedStyle(probe).color;
        });
        probe.remove();

        const rgb = colors.secondary.match(/[\d.]+/g)?.slice(0, 3).map(Number);
        if (!rgb || rgb.length !== 3) return;
        const luminance = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
        const palette = luminance < 128 ? 'dark' : 'light';

        properties.forEach(property => {
            const varName = `--ld-site-${palette}-${property}`;
            if (document.documentElement.style.getPropertyValue(varName) !== colors[property]) {
                document.documentElement.style.setProperty(varName, colors[property]);
            }
        });
    }

    function applyDisplayMode(mode) {
        captureSitePalette();
        document.documentElement.dataset.ldFavDisplayMode = DISPLAY_MODES.includes(mode) ? mode : 'system';
    }

    function getButtonPosition() {
        const pos = GM_getValue(BUTTON_POS_KEY, 'reply-right');
        if (pos === 'floor') {
            saveButtonPosition('reply-right');
            return 'reply-right';
        }
        return pos;
    }

    function saveButtonPosition(pos) {
        GM_setValue(BUTTON_POS_KEY, pos);
    }

    function getAutoSyncEnabled() {
        return GM_getValue(AUTO_SYNC_KEY, false);
    }

    function saveAutoSyncEnabled(enabled) {
        GM_setValue(AUTO_SYNC_KEY, Boolean(enabled));
    }

    function getLastAutoSync() {
        return Number(GM_getValue(LAST_AUTO_SYNC_KEY, 0)) || 0;
    }

    function saveLastAutoSync(timestamp) {
        GM_setValue(LAST_AUTO_SYNC_KEY, timestamp);
    }

    function getLastSyncAt() {
        return Number(GM_getValue(LAST_SYNC_AT_KEY, 0)) || 0;
    }

    function saveLastSyncAt(timestamp) {
        GM_setValue(LAST_SYNC_AT_KEY, timestamp);
    }

    function getMergeImportEnabled() {
        return GM_getValue(MERGE_IMPORT_KEY, true) !== false;
    }

    function saveMergeImportEnabled(enabled) {
        GM_setValue(MERGE_IMPORT_KEY, Boolean(enabled));
    }

    function getPanelSortOrder() {
        const order = GM_getValue(PANEL_SORT_ORDER_KEY, 'desc');
        return PANEL_SORT_ORDERS.includes(order) ? order : 'desc';
    }

    function savePanelSortOrder(order) {
        if (PANEL_SORT_ORDERS.includes(order)) GM_setValue(PANEL_SORT_ORDER_KEY, order);
    }

    function getPanelPageSize() {
        const savedSize = Number(GM_getValue(PANEL_PAGE_SIZE_KEY, 50));
        return PANEL_PAGE_SIZES.includes(savedSize) ? savedSize : 50;
    }

    function savePanelPageSize(size) {
        if (PANEL_PAGE_SIZES.includes(size)) GM_setValue(PANEL_PAGE_SIZE_KEY, size);
    }

    function getGithubToken() {
        return GM_getValue(GITHUB_TOKEN_KEY, '');
    }

    function saveGithubToken(token) {
        GM_setValue(GITHUB_TOKEN_KEY, token);
    }

    function getGistId() {
        return GM_getValue(GIST_ID_KEY, '');
    }

    function saveGistId(gistId) {
        GM_setValue(GIST_ID_KEY, gistId);
    }

    function hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function applyTheme(theme) {
        const themeColor = themes[theme]?.color || themes.orange.color;
        document.documentElement.style.setProperty('--ld-theme-color', themeColor);
        document.documentElement.style.setProperty('--ld-theme-bg-light', hexToRgba(themeColor, 0.1));
        document.documentElement.style.setProperty('--ld-theme-bg-dark', hexToRgba(themeColor, 0.2));
    }

    function getFolders() {
        const saved = GM_getValue(FOLDERS_KEY, null);
        let folders = [...defaultFolders];
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    folders = parsed.filter(f => typeof f === 'string' && f.trim());
                }
            } catch (e) {
                console.error('LinuxDo 收藏夹: 解析文件夹列表失败，已回退默认配置', e);
            }
        }
        if (!folders.includes('默认收藏')) {
            folders.unshift('默认收藏');
        }
        return folders;
    }

    function saveFolders(folders) {
        GM_setValue(FOLDERS_KEY, JSON.stringify(folders));
    }

    let normalizedFavoritesRaw = null;
    let cachedFavoritesRaw = null;
    let cachedFavoritesSnapshot = {};

    function getFavoritesSnapshot() {
        const saved = GM_getValue(STORAGE_KEY, null);
        if (!saved) {
            cachedFavoritesRaw = null;
            cachedFavoritesSnapshot = {};
            normalizedFavoritesRaw = null;
            return cachedFavoritesSnapshot;
        }
        if (saved === cachedFavoritesRaw && saved === normalizedFavoritesRaw) {
            return cachedFavoritesSnapshot;
        }
        const favs = getFavorites();
        cachedFavoritesRaw = GM_getValue(STORAGE_KEY, null);
        cachedFavoritesSnapshot = favs;
        return cachedFavoritesSnapshot;
    }

    function getFavorites() {
        const saved = GM_getValue(STORAGE_KEY, null);
        if (!saved) {
            normalizedFavoritesRaw = null;
            cachedFavoritesRaw = null;
            cachedFavoritesSnapshot = {};
            return {};
        }

        let favs;
        try {
            const parsed = JSON.parse(saved);
            favs = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
        } catch (e) {
            console.error('LinuxDo 收藏夹: 解析收藏数据失败', e);
            return {};
        }

        if (saved === normalizedFavoritesRaw) return favs;

        let dirty = false;
        for (const [, fav] of Object.entries(favs)) {
            if (!fav || typeof fav !== 'object') continue;
            if (fav.url && fav.url.includes('/null')) {
                fav.url = fav.url.replace('/null', '');
                dirty = true;
            }
            if (fav.postNumber === 'null' || fav.postNumber === null) {
                fav.postNumber = undefined;
                dirty = true;
            }
            if (fav.title && fav.title.includes(' - #null')) {
                fav.title = fav.title.replace(' - #null', '');
                dirty = true;
            }
            const normalizedUrl = normalizeStoredFavoriteUrl(fav);
            if (normalizedUrl && normalizedUrl !== fav.url) {
                fav.url = normalizedUrl;
                dirty = true;
            }
        }
        if (dirty) {
            const serialized = JSON.stringify(favs);
            GM_setValue(STORAGE_KEY, serialized);
            normalizedFavoritesRaw = serialized;
        } else {
            normalizedFavoritesRaw = saved;
        }
        return favs;
    }

    function saveFavorites(favorites) {
        GM_setValue(STORAGE_KEY, JSON.stringify(favorites));
        normalizedFavoritesRaw = null;
        cachedFavoritesRaw = null;
    }

    function deleteFolderAndFavorites(folder) {
        const folders = getFolders().filter(f => f !== folder);
        saveFolders(folders);

        const favs = getFavorites();
        Object.keys(favs).forEach(id => {
            if (favs[id].folder === folder) delete favs[id];
        });
        saveFavorites(favs);
    }

    function getTopicId() {
        const routeParts = getTopicRouteParts();
        if (routeParts) return routeParts.topicId;

        const domTopicId = getDomTopicId();
        if (/^\d+$/.test(domTopicId || '')) return domTopicId;

        const canonical = document.querySelector('link[rel="canonical"]')?.href;
        const canonicalMatch = canonical?.match(/\/(?:t|n\/topic)\/(?:.*?\/)?(\d+)(?:\/|$)/);
        return canonicalMatch ? canonicalMatch[1] : null;
    }

    function getDomTopicId() {
        const topicIdEl = document.querySelector('[data-topic-id]');
        return topicIdEl?.getAttribute('data-topic-id') || null;
    }

    function getStoredFavoriteTopicId(fav) {
        if (/^\d+$/.test(String(fav?.topicId || ''))) return String(fav.topicId);
        const idTopic = String(fav?.id || '').split('_')[0];
        return /^\d+$/.test(idTopic) ? idTopic : null;
    }

    function getTopicRouteParts(pathname = window.location.pathname) {
        const routeMatch = pathname.match(/^\/(?:t|n\/topic)\/(.+?)(?:\/)?$/);
        if (!routeMatch) return null;

        const segments = routeMatch[1].split('/').filter(Boolean);
        const domTopicId = getDomTopicId();
        const topicIdIndex = /^\d+$/.test(domTopicId || '')
            ? segments.findIndex(segment => segment === domTopicId)
            : segments.findIndex(segment => /^\d+$/.test(segment));
        if (topicIdIndex === -1) return null;

        return {
            topicId: segments[topicIdIndex],
            topicSegments: segments.slice(0, topicIdIndex + 1)
        };
    }

    function getStoredTopicRouteParts(pathname, topicId) {
        const routeMatch = pathname.match(/^\/(?:t|n\/topic)\/(.+?)(?:\/)?$/);
        if (!routeMatch) return null;

        const segments = routeMatch[1].split('/').filter(Boolean);
        const topicIdIndex = topicId
            ? segments.findIndex(segment => segment === topicId)
            : segments.findIndex(segment => /^\d+$/.test(segment));
        if (topicIdIndex === -1) return null;

        return {
            topicId: segments[topicIdIndex],
            topicSegments: segments.slice(0, topicIdIndex + 1),
            trailingSegments: segments.slice(topicIdIndex + 1)
        };
    }

    function getNormalizedTopicPath(pathname = window.location.pathname) {
        const routeParts = getTopicRouteParts(pathname);
        return routeParts ? `/t/${routeParts.topicSegments.join('/')}` : pathname.split('?')[0];
    }

    function getFavoriteUrl(postNumber) {
        const topicPath = getNormalizedTopicPath();
        return postNumber && postNumber !== '1' && postNumber !== 1
            ? `${topicPath}/${postNumber}`
            : topicPath;
    }

    function normalizeStoredFavoriteUrl(fav) {
        if (!fav?.url) return null;

        let parsedUrl = null;
        let pathname = fav.url.split(/[?#]/)[0];
        try {
            parsedUrl = new URL(fav.url);
            pathname = parsedUrl.pathname;
        } catch (e) {
            // Relative URLs are expected for in-site favorites.
        }

        const topicId = getStoredFavoriteTopicId(fav);
        const routeParts = getStoredTopicRouteParts(pathname, topicId);
        if (!routeParts) return null;

        const normalizedPath = `/t/${routeParts.topicSegments.join('/')}`;
        let postNumber = fav.postNumber;
        if ((!postNumber || postNumber === 'null') && fav.isPost) {
            const lastTrailingSegment = routeParts.trailingSegments[routeParts.trailingSegments.length - 1];
            if (/^\d+$/.test(lastTrailingSegment || '')) postNumber = lastTrailingSegment;
        }

        const normalizedUrl = postNumber && postNumber !== '1' && postNumber !== 1
            ? `${normalizedPath}/${postNumber}`
            : normalizedPath;

        return parsedUrl ? `${parsedUrl.origin}${normalizedUrl}` : normalizedUrl;
    }

    function getPostNumber(postElement) {
        if (!postElement) return null;

        const ownNumber = postElement.getAttribute('data-post-number');
        if (ownNumber) return ownNumber;

        // 楼层号挂在 article 外层的 .topic-post 上，article 自身只有 data-post-id
        const container = postElement.closest('[data-post-number]');
        if (container) return container.getAttribute('data-post-number');

        const floorText = postElement.querySelector('#floor-button, .floor-number')?.textContent || '';
        const floorMatch = floorText.match(/(\d+)/);
        return floorMatch ? floorMatch[1] : null;
    }

    function getPostId(postElement) {
        if (!postElement) return null;
        const postId = postElement.getAttribute('data-post-id');
        return postId ? { id: postId, number: getPostNumber(postElement) } : null;
    }

    function isFirstTopicPost(postElement) {
        const postNumber = getPostNumber(postElement);
        if (postNumber) return String(postNumber) === '1';

        return postElement === document.querySelector('article[data-post-id], .topic-post[data-post-id]');
    }

    function getFavoriteForPost(favorites, topicId, postId, postElement) {
        const exactFavorite = favorites[`${topicId}_${postId}`];
        if (exactFavorite) return exactFavorite;
        if (!isFirstTopicPost(postElement)) return null;
        return favorites[`${topicId}_${topicId}`] || favorites[String(topicId)] || null;
    }

    function getTopicInfo() {
        const topicId = getTopicId();
        if (!topicId) return null;

        const titleEl = document.querySelector('.header-title .topic-link span span') ||
                        document.querySelector('#topic-title h1 .topic-link') ||
                        document.querySelector('.fancy-title') ||
                        document.querySelector('.header-title');
        const title = titleEl ? titleEl.textContent.trim() : document.title;

        const categoryEl = document.querySelector('.badge-category__name') ||
                          document.querySelector('.category-name');
        const category = categoryEl ? categoryEl.textContent.trim() : '未分类';

        const tagsEls = document.querySelectorAll('.discourse-tag.box, .tag');
        const tags = [...new Set(Array.from(tagsEls).map(t => t.textContent.trim()))];

        return {
            id: topicId,
            title: title,
            url: getNormalizedTopicPath(),
            category: category,
            tags: tags,
            addedAt: Date.now()
        };
    }

    function getPostInfo(postElement) {
        const topicId = getTopicId();
        if (!topicId || !postElement) return null;

        const postInfo = getPostId(postElement);
        if (!postInfo) return null;

        const titleEl = document.querySelector('.header-title .topic-link span span') ||
                        document.querySelector('#topic-title h1 .topic-link') ||
                        document.querySelector('.fancy-title') ||
                        document.querySelector('.header-title');
        const topicTitle = titleEl ? titleEl.textContent.trim() : document.title;

        const categoryEl = document.querySelector('.badge-category__name') ||
                          document.querySelector('.category-name');
        const category = categoryEl ? categoryEl.textContent.trim() : '未分类';

        const tagsEls = document.querySelectorAll('.discourse-tag.box, .tag');
        const tags = [...new Set(Array.from(tagsEls).map(t => t.textContent.trim()))];

        const cookedEl = postElement.querySelector('.cooked');
        const postContent = cookedEl
            ? cookedEl.textContent.replace(/\s+/g, ' ').trim().substring(0, 160)
            : '';

        const uniqueId = `${topicId}_${postInfo.id}`;

        const postNumber = postInfo.number;
        const isFloor1 = postNumber === '1' || postNumber === 1 || !postNumber;

        return {
            id: uniqueId,
            topicId: topicId,
            postId: postInfo.id,
            postNumber: postNumber,
            title: isFloor1 ? topicTitle : `${topicTitle} - #${postNumber}`,
            url: getFavoriteUrl(postNumber),
            category: category,
            tags: tags,
            replyPreview: postContent,
            addedAt: Date.now(),
            isPost: true
        };
    }

    function updateStoredFavoritePreviewFromPost(postElement, favorite) {
        if (!favorite || favorite.replyPreview) return false;

        const postInfo = getPostInfo(postElement);
        if (!postInfo?.replyPreview) return false;

        favorite.replyPreview = postInfo.replyPreview;
        favorite.postId = favorite.postId || postInfo.postId;
        favorite.postNumber = favorite.postNumber || postInfo.postNumber;
        favorite.isPost = true;
        return true;
    }

    GM_addStyle(`
        .ld-fav-post-btn.btn {
            background: none !important;
            border: none !important;
            cursor: pointer !important;
            padding: 8px !important;
            color: var(--primary-high, #333) !important;
            font-size: 24px !important;
            display: inline-flex !important;
            align-items: center !important;
            gap: 4px !important;
            opacity: 0.7 !important;
            transition: opacity 0.2s !important;
        }
        .ld-fav-post-btn.btn:hover {
            opacity: 1 !important;
            color: var(--ld-theme-color, #e5573c) !important;
        }
        .ld-fav-post-btn.btn.favorited {
            color: var(--ld-theme-color, #e5573c) !important;
            opacity: 1 !important;
        }
        button.ld-fav-post-folder-tag,
        button.ld-fav-topic-badge,
        button.ld-fav-topic-header-tag {
            display: inline-flex !important;
            align-items: center !important;
            align-self: center !important;
            gap: 4px !important;
            box-sizing: border-box !important;
            min-width: 0 !important;
            min-height: 0 !important;
            height: auto !important;
            max-width: min(10rem, 35vw) !important;
            margin: 0 0 0 6px !important;
            padding: 2px 7px !important;
            border: 1px solid var(--primary-low, rgba(128, 128, 128, 0.25)) !important;
            border-radius: 5px !important;
            background: var(--primary-very-low, rgba(128, 128, 128, 0.1)) !important;
            color: var(--primary-high, #333) !important;
            font-family: inherit !important;
            font-size: 12px !important;
            font-weight: 500 !important;
            line-height: 1.35 !important;
            vertical-align: middle !important;
            cursor: pointer !important;
            transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease !important;
        }
        button.ld-fav-post-folder-tag {
            margin-left: 0 !important;
            margin-right: 4px !important;
        }
        .ld-fav-folder-trigger-label {
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
        .ld-fav-folder-trigger-chevron {
            flex: 0 0 5px;
            height: 5px;
            border: solid currentColor;
            border-width: 0 1.5px 1.5px 0;
            opacity: 0.7;
            transform: translateY(-1px) rotate(45deg);
        }
        button:is(.ld-fav-post-folder-tag, .ld-fav-topic-badge, .ld-fav-topic-header-tag):is(:hover, [aria-expanded="true"]) {
            background: var(--primary-low, rgba(128, 128, 128, 0.2)) !important;
            border-color: var(--primary-low-mid, rgba(128, 128, 128, 0.45)) !important;
            color: var(--primary, #111) !important;
        }
        button:is(.ld-fav-post-folder-tag, .ld-fav-topic-badge, .ld-fav-topic-header-tag):focus-visible,
        #ld-fav-add-dialog button:focus-visible {
            outline: 2px solid var(--tertiary, #2687c7);
            outline-offset: -2px;
        }
        .ld-fav-topic-badge.is-bookmark {
            margin-inline-start: 6px;
            color: var(--primary-medium, #666);
            font-size: 0.75rem;
            white-space: nowrap;
            vertical-align: middle;
        }
        #ld-fav-add-dialog {
            box-sizing: border-box;
            max-width: calc(100vw - 24px);
            min-width: min(200px, calc(100vw - 24px));
            overflow-wrap: anywhere;
            overscroll-behavior: contain;
        }
        #ld-fav-add-dialog.show {
            max-height: min(300px, calc(100vh - 24px));
        }
        .ld-fav-post-btn.btn svg {
            width: 1.3em;
            height: 1.3em;
        }
        .ld-fav-dialog {
            position: absolute;
            background: var(--secondary, #fff);
            padding: 0 12px;
            border-radius: 8px;
            z-index: 10001;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
            min-width: 200px;
            max-height: 0;
            overflow: hidden;
            border: 2px solid transparent;
            pointer-events: none;
            opacity: 0;
            transition: max-height 0.18s ease, padding 0.18s ease, border-color 0.18s ease, opacity 0.1s ease 0.08s, transform 0.18s ease;
        }
        #ld-fav-add-dialog {
            transform: translateY(-4px) scale(0.985);
            transform-origin: top right;
        }
        .ld-fav-dialog.show {
            pointer-events: auto;
            opacity: 1;
            max-height: 300px;
            padding: 12px;
            overflow-y: auto;
            border-color: var(--primary-low, #ddd);
            transition: max-height 0.15s ease, padding 0.15s ease, border-color 0.15s ease, opacity 0.1s ease, transform 0.15s ease;
        }
        #ld-fav-add-dialog.show {
            transform: translateY(0) scale(1);
        }
        #ld-fav-new-folder-dialog {
            overflow: hidden;
        }
        .ld-fav-folder-item {
            padding: 8px 12px;
            cursor: pointer;
            border-radius: 4px;
            display: flex;
            align-items: center;
            gap: 8px;
            color: var(--primary, #333);
            font-size: 14px;
        }
        .ld-fav-folder-item:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-folder-item.selected {
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
            color: var(--ld-theme-color, #e5573c);
        }
        #ld-fav-add-dialog button.ld-fav-folder-item,
        #ld-fav-new-folder-btn {
            width: 100%;
            box-sizing: border-box;
            background: transparent;
            text-align: start;
            transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
        }
        #ld-fav-add-dialog button.ld-fav-folder-item {
            border: 0;
        }
        #ld-fav-add-dialog button.ld-fav-folder-item.selected {
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
            color: var(--ld-theme-color, #e5573c);
            font-weight: 600;
        }
        #ld-fav-new-folder-btn {
            border: 0;
            border-top: 1px solid var(--primary-low, #eee);
        }
        #ld-fav-add-dialog button.ld-fav-folder-item:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.12));
            color: var(--ld-theme-color, #e5573c);
            transform: translateX(2px);
        }
        #ld-fav-add-dialog button.ld-fav-folder-item.selected:hover {
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.24));
            color: var(--ld-theme-color, #e5573c);
        }
        #ld-fav-new-folder-btn:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-new-folder {
            padding: 8px 12px;
            cursor: pointer;
            border-radius: 4px;
            display: flex;
            align-items: center;
            gap: 8px;
            color: var(--primary-medium, #888);
            font-size: 14px;
            border-top: 1px solid var(--primary-low, #eee);
            margin-top: 4px;
        }
        .ld-fav-new-folder:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-dialog h4 {
            margin: 0 0 16px 0;
            font-size: 16px;
        }
        .ld-fav-dialog input, .ld-fav-dialog select {
            width: 100%;
            padding: 10px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 6px;
            font-size: 14px;
            margin-bottom: 12px;
            background: var(--secondary, #fff);
            color: var(--primary, #333);
            box-sizing: border-box;
        }
        .ld-fav-dialog-actions {
            display: flex;
            justify-content: flex-end;
            gap: 8px;
        }
        .ld-fav-dialog-actions button {
            padding: 8px 16px;
            border-radius: 6px;
            border: none;
            cursor: pointer;
            font-size: 13px;
        }
        .ld-fav-btn-primary {
            background: var(--ld-theme-color, #e5573c);
            color: white;
        }
        .ld-fav-btn-secondary {
            background: var(--primary-low, #eee);
            color: var(--primary, #333);
        }
        .ld-fav-inline-btn {
            background: none;
            border: 1px dashed var(--primary-low, #ccc);
            color: var(--primary-medium, #888);
            padding: 6px 12px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 12px;
            width: 100%;
            margin-top: 4px;
        }
        .ld-fav-inline-btn:hover {
            border-color: var(--ld-theme-color, #e5573c);
            color: var(--ld-theme-color, #e5573c);
        }
        #ld-fav-panel {
            display: flex;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0);
            z-index: 10002;
            justify-content: center;
            align-items: center;
            pointer-events: none;
            opacity: 0;
            transition: background 0.3s ease, opacity 0.3s ease;
        }
        #ld-fav-panel.show {
            pointer-events: auto;
            opacity: 1;
            background: rgba(0,0,0,0.5);
        }
        #ld-fav-panel.show .ld-fav-panel-body {
            transform: scale(1) translateY(0);
            opacity: 1;
        }
        .ld-fav-panel-close {
            position: absolute;
            top: 20px;
            /* 28.5px：让按钮横向落在「删除」按钮右缘与批量工具条右边框的正中间——
               工具条的可用空间是右内边距 46px + 边框 1px = 47px，34px 按钮居中后两侧各 6.5px；
               再加上工具条右缘到窗口右缘的 22px（16px 内容区右内边距 + 6px 滚动条栅格） */
            right: 28.5px;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 34px;
            padding: 0;
            border: 1px solid var(--primary-low, #ddd);
            border: 1px solid color-mix(in srgb, var(--secondary, #fff) 86%, var(--primary, #222));
            border-radius: 50%;
            background: color-mix(in srgb, var(--secondary, #fff) 94%, var(--primary, #222));
            color: var(--primary-medium, #888);
            font-size: 20px;
            line-height: 1;
            cursor: pointer;
        }
        .ld-fav-panel-close:hover {
            color: var(--ld-theme-color, #e5573c);
            border-color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-panel-close:focus-visible {
            outline: 2px solid var(--ld-theme-color, #e5573c);
            outline-offset: 2px;
        }
        .ld-fav-panel-body {
            display: flex;
            position: relative;
            flex: 1;
            overflow: hidden;
            background: var(--secondary, #fff);
            border-radius: 12px;
            width: 80%;
            max-width: 1000px;
            height: 80vh;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            flex-direction: row;
            transform: scale(0.92) translateY(20px);
            opacity: 0;
            transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
        }
        .ld-fav-panel-sidebar {
            width: 200px;
            min-width: 200px;
            border-right: 1px solid var(--primary-low, #eee);
            border-right: 1px solid color-mix(in srgb, var(--secondary, #fff) 90%, var(--primary, #222));
            overflow-y: auto;
            /* 收藏夹/分类少到不滚动、或已滚到顶底时，滚轮不要穿到背景页面 */
            overscroll-behavior: contain;
            padding: 8px 0;
            background: var(--secondary, #fff);
            background: color-mix(in srgb, var(--secondary, #fff) 95%, var(--primary, #222));
        }
        .ld-fav-panel-sidebar::-webkit-scrollbar {
            width: 6px;
        }
        .ld-fav-panel-sidebar::-webkit-scrollbar-track {
            background: transparent;
        }
        .ld-fav-panel-sidebar::-webkit-scrollbar-thumb {
            background: var(--primary-low, #ccc);
            border-radius: 3px;
        }
        .ld-fav-panel-sidebar::-webkit-scrollbar-thumb:hover {
            background: var(--primary-medium, #999);
        }
        .ld-fav-panel-folder {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 16px;
            cursor: pointer;
            color: var(--primary, #333);
            font-size: 14px;
            position: relative;
        }
        .ld-fav-panel-folder:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-panel-folder.active {
            background: var(--secondary, #fff);
            color: var(--ld-theme-color, #e5573c);
            font-weight: 600;
        }
        .ld-fav-panel-folder-name {
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ld-fav-panel-folder-count,
        .ld-fav-panel-category-count {
            background: color-mix(in srgb, var(--secondary, #fff) 92%, var(--primary, #222));
            color: var(--primary-medium, #888);
            padding: 2px 8px;
            border-radius: 10px;
            font-size: 12px;
            margin-left: 8px;
        }
        .ld-fav-panel-folder-actions {
            display: none;
            gap: 4px;
            margin-left: 8px;
        }
        .ld-fav-panel-folder:hover .ld-fav-panel-folder-actions {
            display: flex;
        }
        .ld-fav-panel-folder-btn {
            background: none;
            border: none;
            cursor: pointer;
            padding: 2px 4px;
            color: var(--primary-medium, #888);
            font-size: 12px;
            border-radius: 3px;
        }
        .ld-fav-panel-folder-btn:hover {
            background: var(--primary-low, #eee);
            color: var(--primary, #333);
        }
        .ld-fav-panel-folder-btn.delete:hover {
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-folder-drag-handle {
            cursor: grab;
            color: var(--primary-medium, #888);
            margin-right: 8px;
            font-size: 12px;
        }
        .ld-fav-panel-folder.dragging {
            opacity: 0.5;
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-folder.drag-over {
            border-top: 2px solid var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-category {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 7px 16px 7px 30px;
            cursor: pointer;
            color: var(--primary-medium, #888);
            font-size: 13px;
            position: relative;
        }
        .ld-fav-panel-category::before {
            content: '';
            position: absolute;
            left: 19px;
            top: 50%;
            width: 4px;
            height: 4px;
            margin-top: -2px;
            border-radius: 50%;
            background: currentColor;
            opacity: 0.45;
        }
        .ld-fav-panel-category:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--primary, #333);
        }
        .ld-fav-panel-category.active {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--ld-theme-color, #e5573c);
            font-weight: 600;
        }
        .ld-fav-panel-category-name {
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ld-fav-panel-add-folder {
            padding: 10px 16px;
            cursor: pointer;
            color: var(--primary-medium, #888);
            font-size: 14px;
            border-top: 1px solid var(--primary-low, #eee);
            margin-top: 8px;
        }
        .ld-fav-panel-add-folder:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--primary, #333);
        }
        .ld-fav-panel-settings {
            padding: 10px 16px;
            cursor: pointer;
            color: var(--primary-medium, #888);
            font-size: 14px;
            border-top: 1px solid var(--primary-low, #eee);
            margin-top: auto;
        }
        .ld-fav-panel-settings:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--primary, #333);
        }
        .ld-fav-settings-panel {
            display: none;
            padding: 12px 16px;
            border-top: 1px solid var(--primary-low, #eee);
            background: var(--primary-low, #f0f0f0);
        }
        .ld-fav-settings-panel.show {
            display: block;
        }
        .ld-fav-settings-title {
            font-size: 13px;
            color: var(--primary-medium, #888);
            margin-bottom: 10px;
        }
        .ld-fav-mode-options {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-bottom: 4px;
        }
        .ld-fav-mode-option {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 13px;
            color: var(--primary, #333);
            cursor: pointer;
        }
        .ld-fav-mode-option input[type="radio"],
        .ld-fav-mode-option input[type="checkbox"] {
            accent-color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-theme-options {
            display: grid;
            grid-template-columns: repeat(12, minmax(0, 1fr));
            align-items: center;
            gap: 6px;
        }
        .ld-fav-theme-option {
            justify-self: center;
            width: min(28px, 100%);
            min-width: 0;
            min-height: 0;
            height: auto;
            aspect-ratio: 1;
            margin: 0 !important;
            padding: 0;
            border-radius: 50%;
            cursor: pointer;
            border: 2px solid transparent;
            appearance: none;
            transition: transform 0.2s;
        }
        .ld-fav-theme-option:hover {
            transform: scale(1.1);
        }
        .ld-fav-theme-option.active {
            border-color: var(--primary, #333);
            box-shadow: 0 0 0 2px var(--secondary, #fff);
        }
        .ld-fav-settings-content {
            padding: 20px;
            max-width: 600px;
        }
        .ld-fav-settings-header {
            font-size: 20px;
            font-weight: 600;
            color: var(--primary, #333);
            margin: 0 0 24px 0;
            padding-bottom: 12px;
            border-bottom: 2px solid var(--ld-theme-color, #e5573c);
        }
        .ld-fav-settings-section {
            margin-bottom: 28px;
            padding: 16px;
            background: var(--primary-low, #f5f5f5);
            border-radius: 8px;
        }
        .ld-fav-settings-content .ld-fav-settings-title {
            font-size: 15px;
            font-weight: 600;
            color: var(--primary, #333);
            margin-bottom: 12px;
        }
        .ld-fav-settings-desc {
            font-size: 13px;
            color: var(--primary-medium, #888);
            margin-bottom: 16px;
        }
        .ld-fav-settings-field {
            margin-bottom: 16px;
        }
        .ld-fav-settings-advanced {
            margin-top: 12px;
        }
        .ld-fav-settings-advanced summary {
            font-size: 13px;
            color: var(--primary-medium, #888);
            cursor: pointer;
            user-select: none;
        }
        .ld-fav-settings-advanced summary:hover {
            color: var(--primary, #333);
        }
        .ld-fav-settings-advanced[open] summary {
            margin-bottom: 12px;
        }
        .ld-fav-settings-label {
            display: block;
            font-size: 13px;
            font-weight: 500;
            color: var(--primary, #333);
            margin-bottom: 6px;
        }
        .ld-fav-settings-input {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 6px;
            font-size: 14px;
            background: var(--secondary, #fff) !important;
            color: var(--primary, #333) !important;
            -webkit-text-fill-color: var(--primary, #333);
            caret-color: var(--ld-theme-color, #e5573c);
            box-sizing: border-box;
            transition: border-color 0.2s;
        }
        .ld-fav-settings-input:focus {
            outline: none !important;
            border-color: var(--ld-theme-color, #e5573c) !important;
            box-shadow: 0 0 0 2px var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1)) !important;
        }
        .ld-fav-settings-input:-webkit-autofill,
        .ld-fav-settings-input:-webkit-autofill:hover {
            -webkit-text-fill-color: var(--primary, #333) !important;
            box-shadow: 0 0 0 1000px var(--secondary, #fff) inset !important;
            caret-color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-settings-input:-webkit-autofill:focus {
            -webkit-text-fill-color: var(--primary, #333) !important;
            box-shadow: 0 0 0 1000px var(--secondary, #fff) inset, 0 0 0 2px var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1)) !important;
        }
        .ld-fav-settings-hint {
            font-size: 12px;
            color: var(--primary-medium, #888);
            margin-top: 6px;
        }
        .ld-fav-settings-hint a {
            color: var(--ld-theme-color, #e5573c);
            text-decoration: none;
        }
        .ld-fav-settings-hint a:hover {
            text-decoration: underline;
        }
        .ld-fav-settings-actions {
            display: flex;
            gap: 10px;
            margin-top: 16px;
        }
        .ld-fav-settings-btn {
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            background: var(--ld-theme-color, #e5573c);
            color: white;
            transition: opacity 0.2s;
        }
        .ld-fav-settings-btn:hover {
            opacity: 0.9;
        }
        .ld-fav-settings-btn.secondary {
            background: var(--primary-low, #eee);
            color: var(--primary, #333);
        }
        .ld-fav-settings-btn.secondary:hover {
            background: var(--primary-low, #ddd);
        }
        .ld-fav-settings-status {
            margin-top: 12px;
            padding: 10px;
            border-radius: 6px;
            font-size: 13px;
            display: none;
        }
        .ld-fav-settings-status.success {
            display: block;
            background: #d4edda;
            color: #155724;
        }
        .ld-fav-settings-status.error {
            display: block;
            background: #f8d7da;
            color: #721c24;
        }
        .ld-fav-settings-status.info {
            display: block;
            background: #d1ecf1;
            color: #0c5460;
        }
        .ld-fav-settings-content {
            width: min(100%, 760px);
            max-width: none;
            margin: 0 auto;
            padding: 24px;
            box-sizing: border-box;
        }
        .ld-fav-settings-header {
            margin: 0 0 20px;
            padding: 0 0 14px;
            border-bottom: 1px solid var(--ld-theme-color, #e5573c);
            font-size: 20px;
        }
        .ld-fav-settings-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 28px;
            align-items: start;
        }
        .ld-fav-settings-section {
            margin: 0;
            padding: 18px 0;
            background: transparent;
            border-radius: 0;
            border-bottom: 1px solid var(--primary-low, #eee);
        }
        .ld-fav-settings-section.wide {
            grid-column: 1 / -1;
        }
        .ld-fav-settings-section:first-child,
        .ld-fav-settings-section:nth-child(2) {
            padding-top: 0;
        }
        .ld-fav-settings-section .ld-fav-settings-title {
            margin-bottom: 14px;
        }
        .ld-fav-settings-desc {
            max-width: 680px;
            line-height: 1.6;
        }
        .ld-fav-display-options {
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
            margin-bottom: 16px;
        }
        .ld-fav-display-option {
            position: relative;
            display: block !important;
            width: auto;
            min-height: 42px;
            padding: 10px 12px;
            box-sizing: border-box;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 8px;
            text-align: center;
            margin: 0 !important;
            cursor: pointer;
            transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
        }
        .ld-fav-display-option input {
            position: absolute;
            opacity: 0;
            pointer-events: none;
        }
        .ld-fav-display-option span {
            display: block;
            width: 100%;
            box-sizing: border-box;
            color: var(--primary, #333);
            font-size: 13px;
            text-align: center;
            line-height: 20px;
            transition: color 0.15s ease;
        }
        .ld-fav-display-option:hover span,
        .ld-fav-display-option input:checked + span {
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-display-option:hover,
        .ld-fav-display-option:has(input:checked) {
            border-color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-display-option:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-display-option input:checked + span {
            font-weight: 600;
        }
        .ld-fav-display-option:has(input:checked) {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-settings-subtitle {
            display: block;
            margin-bottom: 8px;
            color: var(--primary-medium, #888);
            font-size: 12px;
        }
        .ld-fav-settings-section .ld-fav-mode-options {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
            margin-bottom: 16px;
        }
        .ld-fav-settings-section #ld-fav-content-preview-options {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .ld-fav-settings-section .ld-fav-mode-option:not(.ld-fav-settings-sync-toggle) {
            position: relative;
            justify-content: center;
            min-height: 42px;
            margin: 0 !important;
            padding: 10px 12px;
            box-sizing: border-box;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 8px;
            background: transparent;
            text-align: center;
            transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
        }
        .ld-fav-settings-section .ld-fav-mode-option:not(.ld-fav-settings-sync-toggle) input[type="radio"] {
            position: absolute;
            width: 1px;
            height: 1px;
            opacity: 0;
            pointer-events: none;
        }
        .ld-fav-settings-section .ld-fav-mode-option:not(.ld-fav-settings-sync-toggle):hover {
            border-color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-settings-section .ld-fav-mode-option:not(.ld-fav-settings-sync-toggle):has(input[type="radio"]:checked) {
            border-color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-settings-section .ld-fav-mode-option:not(.ld-fav-settings-sync-toggle):has(input[type="radio"]:checked) span {
            color: var(--ld-theme-color, #e5573c);
            font-weight: 600;
        }
        .ld-fav-settings-section .ld-fav-mode-option:not(.ld-fav-settings-sync-toggle):has(input[type="radio"]:focus-visible) {
            box-shadow: 0 0 0 3px var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
        }
        .ld-fav-settings-action-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
            margin-top: 16px;
        }
        .ld-fav-settings-action-grid .ld-fav-settings-btn {
            width: 100%;
        }
        .ld-fav-settings-subsection {
            margin-top: 24px;
            padding-top: 20px;
            border-top: 1px solid var(--primary-low, #eee);
        }
        .ld-fav-settings-subsection-title {
            margin-bottom: 8px;
            color: var(--primary, #333);
            font-size: 14px;
            font-weight: 600;
        }
        .ld-fav-settings-sync-toggle {
            margin-top: 12px;
            padding: 10px 8px !important;
            line-height: 1.5;
        }
        @media (max-width: 900px) {
            .ld-fav-settings-content {
                padding: 18px 16px;
            }
            .ld-fav-settings-grid {
                grid-template-columns: 1fr;
            }
            .ld-fav-settings-section.wide {
                grid-column: auto;
            }
            .ld-fav-settings-section:nth-child(2) {
                padding-top: 18px;
            }
            .ld-fav-settings-action-grid {
                grid-template-columns: 1fr;
            }
        }
        @media (max-width: 600px) {
            .ld-fav-display-options {
                grid-template-columns: 1fr;
            }
            .ld-fav-settings-section .ld-fav-mode-options {
                grid-template-columns: 1fr;
            }
        }
        :root[data-ld-fav-display-mode="light"] #ld-fav-panel,
        :root[data-ld-fav-display-mode="light"] .ld-fav-dialog,
        :root[data-ld-fav-display-mode="light"] .ld-fav-inline-dialog {
            --primary: var(--ld-site-light-primary, #22252a);
            --primary-medium: var(--ld-site-light-primary-medium, #737982);
            --primary-low: var(--ld-site-light-primary-low, #eceef1);
            --secondary: var(--ld-site-light-secondary, #ffffff);
            --highlight-low: var(--ld-site-light-highlight-low, #f4f5f6);
            --danger: var(--ld-site-light-danger, #d1453b);
            color-scheme: light;
        }
        :root[data-ld-fav-display-mode="dark"] #ld-fav-panel,
        :root[data-ld-fav-display-mode="dark"] .ld-fav-dialog,
        :root[data-ld-fav-display-mode="dark"] .ld-fav-inline-dialog {
            --primary: var(--ld-site-dark-primary, #f1f3f5);
            --primary-medium: var(--ld-site-dark-primary-medium, #a5adb8);
            --primary-low: var(--ld-site-dark-primary-low, #34383e);
            --secondary: var(--ld-site-dark-secondary, #202328);
            --highlight-low: var(--ld-site-dark-highlight-low, #2b3036);
            --danger: var(--ld-site-dark-danger, #ff7168);
            color-scheme: dark;
        }
        .ld-fav-panel-rename-input {
            width: 100%;
            padding: 4px 8px;
            border: 1px solid var(--ld-theme-color, #e5573c);
            border-radius: 4px;
            font-size: 14px;
            background: var(--secondary, #fff);
            color: var(--primary, #333);
        }
        .ld-fav-inline-dialog {
            position: absolute;
            background: var(--secondary, #fff);
            border: 2px solid var(--primary-low, #ddd);
            border-radius: 8px;
            padding: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10002;
            min-width: 200px;
            pointer-events: none;
            opacity: 0;
            transform: translateY(-8px) scale(0.96);
            transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .ld-fav-inline-dialog.show {
            pointer-events: auto;
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        .ld-fav-inline-dialog-title {
            font-size: 14px;
            color: var(--primary, #333);
            margin-bottom: 10px;
        }
        .ld-fav-inline-dialog-input {
            width: 100%;
            padding: 8px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 4px;
            font-size: 14px;
            margin-bottom: 10px;
            box-sizing: border-box;
            outline: none !important;
            background: var(--secondary, #fff) !important;
            color: var(--primary, #333) !important;
            -webkit-text-fill-color: var(--primary, #333) !important;
            color-scheme: inherit;
        }
        .ld-fav-inline-dialog-input.error {
            border-color: #e5573c !important;
            outline: none !important;
        }
        .ld-fav-inline-dialog-actions {
            display: flex;
            justify-content: flex-end;
            gap: 8px;
        }
        .ld-fav-inline-dialog-btn {
            padding: 6px 12px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 13px;
        }
        .ld-fav-inline-dialog-btn.confirm {
            background: var(--ld-theme-color, #e5573c);
            color: white;
        }
        .ld-fav-inline-dialog-btn.cancel {
            background: var(--primary-low, #eee);
            color: var(--primary, #333);
        }
        .ld-fav-panel-content {
            --ld-fav-content-radius: 8px;
            flex: 1;
            overflow-y: auto;
            /* 常驻滚动条栅格：列表短到不滚动时也占住 6px，批量工具条与关闭按钮的
               几何才与滚动时一致（否则右侧整体多出 6px，关闭按钮的居中会偏） */
            scrollbar-gutter: stable;
            /* 列表短到不滚动、或已滚到底时，滚轮不要穿到背景页面（分类内帖子少于
               一屏就是这个情形）。列表本身不可滚时写在滚动容器上也照样生效 */
            overscroll-behavior: contain;
            padding: 16px;
        }
        .ld-fav-panel-content::-webkit-scrollbar {
            width: 6px;
        }
        .ld-fav-panel-content::-webkit-scrollbar-track {
            background: transparent;
        }
        .ld-fav-panel-content::-webkit-scrollbar-thumb {
            background: var(--primary-low, #ccc);
            border-radius: 3px;
        }
        .ld-fav-panel-content::-webkit-scrollbar-thumb:hover {
            background: var(--primary-medium, #999);
        }
        .ld-fav-panel-search {
            display: flex;
            align-items: center;
            gap: 8px;
            /* 为右上角浮动的关闭按钮留位，避免输入框压到按钮 */
            padding-right: 46px;
            margin-bottom: 16px;
        }
        .ld-fav-panel-search input {
            width: auto;
            min-width: 0;
            flex: 1;
            height: 42px;
            padding: 0 14px;
            border: 1px solid var(--primary-low, #ddd);
            border: 1px solid color-mix(in srgb, var(--secondary, #fff) 86%, var(--primary, #222));
            border-radius: var(--ld-fav-content-radius, 8px) !important;
            font-size: 14px;
            background: color-mix(in srgb, var(--secondary, #fff) 98%, var(--primary, #222)) !important;
            color: var(--primary, #333) !important;
            -webkit-text-fill-color: var(--primary, #333) !important;
            caret-color: var(--ld-theme-color, #e5573c);
            box-sizing: border-box;
            font-family: inherit;
            letter-spacing: 0;
            outline: none !important;
            box-shadow: none !important;
            appearance: none;
            transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
        }
        .ld-fav-panel-search input:hover:not(:focus) {
            border-color: color-mix(in srgb, var(--secondary, #fff) 75%, var(--primary, #222));
        }
        .ld-fav-panel-search input:focus {
            border-color: var(--ld-theme-color, #e5573c) !important;
            background: var(--secondary, #fff) !important;
            box-shadow: 0 0 0 2px var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1)) !important;
        }
        .ld-fav-panel-search input::placeholder {
            color: var(--primary-medium, #999);
            opacity: 0.78;
        }
        .ld-fav-panel-sort-btn {
            flex: 0 0 auto;
            height: 42px;
            padding: 0 12px;
            border: 1px solid color-mix(in srgb, var(--secondary, #fff) 86%, var(--primary, #222));
            border-radius: var(--ld-fav-content-radius, 8px);
            background: color-mix(in srgb, var(--secondary, #fff) 98%, var(--primary, #222));
            color: var(--primary-medium, #666);
            font-size: 13px;
            white-space: nowrap;
            cursor: pointer;
            transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
        }
        .ld-fav-panel-sort-btn:hover {
            border-color: var(--ld-theme-color, #e5573c);
            color: var(--ld-theme-color, #e5573c);
            background: var(--secondary, #fff);
        }
        .ld-fav-settings-last-sync {
            margin-top: 8px;
            font-size: 12px;
            color: var(--primary-medium, #888);
        }
        #ld-fav-panel input[type="text"],
        #ld-fav-panel input[type="search"],
        #ld-fav-panel input[type="password"],
        #ld-fav-panel input:not([type]),
        .ld-fav-dialog input[type="text"],
        .ld-fav-dialog input[type="search"],
        .ld-fav-dialog input[type="password"],
        .ld-fav-dialog input:not([type]),
        .ld-fav-inline-dialog input[type="text"],
        .ld-fav-inline-dialog input[type="search"],
        .ld-fav-inline-dialog input[type="password"],
        .ld-fav-inline-dialog input:not([type]) {
            background-color: var(--secondary, #fff) !important;
            color: var(--primary, #333) !important;
            -webkit-text-fill-color: var(--primary, #333) !important;
            color-scheme: inherit;
        }
        .ld-fav-panel-bulk-toolbar {
            position: sticky;
            top: -16px;
            z-index: 8;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 12px;
            /* 上内边距 19px（不是 10px）：顶栏吸附到内容区顶部后，这一行的中心要落在
               右上角固定的关闭按钮中心（距窗口上沿 20 + 17 = 37px）上，
               否则关闭按钮会比其他按钮低 9px */
            padding: 19px 12px 10px;
            /* 为右上角浮动的关闭按钮留位（顶部吸附时不会被按钮压住） */
            padding-right: 46px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: var(--ld-fav-content-radius, 8px);
            background: color-mix(in srgb, var(--secondary, #fff) 96%, var(--primary, #222));
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
        }
        .ld-fav-panel-bulk-count {
            color: var(--primary-medium, #888);
            font-size: 13px;
        }
        .ld-fav-panel-bulk-count strong {
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-bulk-actions {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 6px;
        }
        .ld-fav-panel-bulk-btn {
            height: 34px;
            padding: 0 12px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 7px;
            background: var(--secondary, #fff);
            color: var(--primary, #333);
            cursor: pointer;
            font-size: 13px;
        }
        .ld-fav-panel-bulk-btn:hover:not(:disabled) {
            border-color: var(--ld-theme-color, #e5573c);
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-bulk-btn.danger:hover:not(:disabled) {
            border-color: var(--danger, #d1453b);
            color: var(--danger, #d1453b);
        }
        .ld-fav-panel-bulk-btn:disabled {
            cursor: not-allowed;
            opacity: 0.45;
        }
        .ld-fav-panel-bulk-move {
            position: relative;
        }
        .ld-fav-panel-bulk-menu {
            position: absolute;
            top: calc(100% + 6px);
            right: 0;
            width: 180px;
            max-height: 240px;
            overflow-y: auto;
            padding: 5px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 8px;
            background: var(--secondary, #fff);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(-3px);
            transition: opacity 0.1s ease, transform 0.1s ease, visibility 0.1s;
            z-index: 4;
        }
        .ld-fav-panel-bulk-move.open .ld-fav-panel-bulk-menu {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0);
        }
        .ld-fav-panel-bulk-folder {
            display: block;
            width: 100%;
            padding: 8px 10px;
            border: 0;
            border-radius: 6px;
            background: transparent;
            color: var(--primary, #333);
            cursor: pointer;
            text-align: left;
            font-size: 13px;
        }
        .ld-fav-panel-bulk-folder:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-empty {
            text-align: center;
            padding: 40px 20px;
            color: var(--primary-medium, #888);
        }
        .ld-fav-panel-pagination {
            position: sticky;
            bottom: -16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
            margin: 12px -16px -16px;
            padding: 12px 20px 16px;
            border-top: 1px solid var(--primary-low, #eee);
            background: var(--secondary, #fff);
            color: var(--primary-medium, #888);
            font-size: 13px;
            z-index: 1;
        }
        .ld-fav-panel-pagination-controls {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex-wrap: wrap;
            gap: 14px;
        }
        .ld-fav-panel-page-size,
        .ld-fav-panel-page-buttons {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        .ld-fav-panel-page-size {
            height: 34px;
            margin: 0 !important;
            display: flex;
            align-items: center;
            gap: 8px;
            white-space: nowrap;
            color: var(--primary-medium, #888);
            font-weight: 400;
            line-height: 1;
        }
        .ld-fav-panel-page-size-picker {
            position: relative;
            width: 96px;
            flex: 0 0 96px;
        }
        .ld-fav-panel-page-size-trigger {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            height: 34px;
            box-sizing: border-box;
            padding: 0 30px 0 12px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 8px;
            background: var(--secondary, #fff);
            color: var(--primary, #333);
            font-size: 13px;
            line-height: 1;
            cursor: pointer;
            outline: none;
        }
        .ld-fav-panel-page-size-trigger::after {
            content: '';
            position: absolute;
            top: 50%;
            right: 11px;
            width: 7px;
            height: 7px;
            border-right: 1.5px solid var(--primary-medium, #888);
            border-bottom: 1.5px solid var(--primary-medium, #888);
            transform: translateY(-70%) rotate(45deg);
            pointer-events: none;
            transition: transform 0.1s ease;
        }
        .ld-fav-panel-page-size-picker.open .ld-fav-panel-page-size-trigger::after {
            transform: translateY(-30%) rotate(225deg);
        }
        .ld-fav-panel-page-size-trigger:hover,
        .ld-fav-panel-page-size-trigger:focus,
        .ld-fav-panel-page-size-picker.open .ld-fav-panel-page-size-trigger {
            border-color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-page-size-menu {
            position: absolute;
            right: 0;
            bottom: calc(100% + 6px);
            width: 96px;
            box-sizing: border-box;
            padding: 4px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 8px;
            background: var(--secondary, #fff);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(3px);
            transition: opacity 0.08s ease, transform 0.08s ease, visibility 0.08s;
            z-index: 3;
        }
        .ld-fav-panel-page-size-picker.open .ld-fav-panel-page-size-menu {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0);
        }
        .ld-fav-panel-page-size-option {
            display: block;
            width: 100%;
            height: 32px;
            padding: 0 10px;
            border: 0;
            border-radius: 6px;
            background: transparent;
            color: var(--primary, #333);
            text-align: left;
            font-size: 13px;
            line-height: 32px;
            cursor: pointer;
        }
        .ld-fav-panel-page-size-option:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-panel-page-size-option.active {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            color: var(--ld-theme-color, #e5573c);
            font-weight: 600;
        }
        .ld-fav-panel-page-btn {
            min-width: 34px;
            height: 34px;
            padding: 0 10px;
            border: 1px solid var(--primary-low, #ddd);
            border-radius: 8px;
            background: var(--secondary, #fff);
            color: var(--primary, #333);
            cursor: pointer;
            font-size: 13px;
            line-height: 32px;
            transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
        }
        .ld-fav-panel-page-btn:hover:not(:disabled) {
            border-color: var(--ld-theme-color, #e5573c);
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-page-btn.active {
            border-color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-color, #e5573c);
            color: #fff;
            font-weight: 600;
        }
        .ld-fav-panel-page-btn:disabled {
            border-color: transparent;
            background: color-mix(in srgb, var(--secondary, #fff) 94%, var(--primary, #222));
            color: var(--primary-medium, #888);
            cursor: not-allowed;
            opacity: 0.5;
        }
        .ld-fav-panel-page-ellipsis {
            min-width: 18px;
            text-align: center;
        }
        @keyframes ld-fav-item-in {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .ld-fav-panel-item {
            padding: 12px;
            border-radius: var(--ld-fav-content-radius, 8px);
            margin-bottom: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 1px solid var(--primary-low, #eee);
            border: 1px solid color-mix(in srgb, var(--secondary, #fff) 91%, var(--primary, #222));
            background: var(--secondary, #fff);
            background: color-mix(in srgb, var(--secondary, #fff) 97%, var(--primary, #222));
            position: relative;
            animation: ld-fav-item-in 0.25s ease both;
            gap: 12px;
        }
        .ld-fav-panel-item.selected {
            border-color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-panel-item-checkbox {
            flex: 0 0 18px !important;
            width: 18px !important;
            min-width: 18px !important;
            max-width: 18px !important;
            height: 18px !important;
            min-height: 18px !important;
            max-height: 18px !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-appearance: none !important;
            appearance: none !important;
            display: grid;
            place-content: center;
            box-sizing: border-box !important;
            border: 1.5px solid color-mix(in srgb, var(--primary, #222) 38%, transparent) !important;
            border-radius: 5px !important;
            background: var(--secondary, #fff) !important;
            cursor: pointer;
            transition: background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .ld-fav-panel-item-checkbox::before {
            content: '';
            width: 4px;
            height: 8px;
            margin-top: -2px;
            border: solid #fff;
            border-width: 0 2px 2px 0;
            transform: rotate(45deg) scale(0);
            transform-origin: center;
            transition: transform 0.12s ease;
        }
        .ld-fav-panel-item-checkbox:hover {
            border-color: var(--ld-theme-color, #e5573c) !important;
        }
        .ld-fav-panel-item-checkbox:checked,
        .ld-fav-panel-item.selected .ld-fav-panel-item-checkbox {
            border-color: var(--ld-theme-color, #e5573c) !important;
            background: var(--ld-theme-color, #e5573c) !important;
        }
        .ld-fav-panel-item-checkbox:checked::before,
        .ld-fav-panel-item.selected .ld-fav-panel-item-checkbox::before {
            transform: rotate(45deg) scale(1);
        }
        .ld-fav-panel-item-checkbox:focus-visible {
            outline: none;
            box-shadow: 0 0 0 3px var(--ld-theme-bg-light, rgba(229, 87, 60, 0.16));
        }
        #ld-fav-panel-list.ld-fav-panel-list-no-enter .ld-fav-panel-item {
            animation: none !important;
        }
        .ld-fav-panel-item.ld-fav-panel-item-moving {
            transition: transform 0.22s ease;
        }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(1) { animation-delay: 0s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(2) { animation-delay: 0.03s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(3) { animation-delay: 0.06s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(4) { animation-delay: 0.09s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(5) { animation-delay: 0.12s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(6) { animation-delay: 0.15s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(7) { animation-delay: 0.18s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(8) { animation-delay: 0.21s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(9) { animation-delay: 0.24s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(10) { animation-delay: 0.27s; }
        #ld-fav-panel-list .ld-fav-panel-item:nth-child(n+11) { animation-delay: 0.3s; }
        .ld-fav-panel-item:hover {
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
        }
        .ld-fav-panel-item-content {
            flex: 1;
            min-width: 0;
        }
        .ld-fav-panel-item-title {
            color: var(--primary, #333);
            text-decoration: none;
            font-size: 14px;
            line-height: 1.4;
            display: block;
            margin-bottom: 5px;
        }
        .ld-fav-panel-item-title:visited {
            color: var(--primary, #333);
        }
        .ld-fav-panel-item-title:hover {
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-panel-item-title-content {
            display: flex;
            align-items: flex-start;
            gap: 6px;
        }
        /* 楼层收藏把正文当标题，最多两行；-webkit-box 是 line-clamp 生效的前提 */
        .ld-fav-panel-item-title-text {
            flex: 1 1 auto;
            min-width: 0;
            overflow: hidden;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            white-space: normal;
        }
        .ld-fav-panel-item-floor {
            flex: none;
            font-size: 12px;
            line-height: 1.4;
            color: var(--primary-medium, #888);
            background: color-mix(in srgb, var(--secondary, #fff) 95%, var(--primary, #222));
            padding: 1px 6px;
            border-radius: 4px;
        }
        .ld-fav-panel-group {
            display: flex;
            align-items: center;
            gap: 8px;
            margin: 4px 0 8px;
            padding: 0 2px 6px;
            border-bottom: 1px solid color-mix(in srgb, var(--secondary, #fff) 88%, var(--primary, #222));
            color: var(--primary-medium, #888);
            font-size: 12px;
            font-weight: 600;
        }
        .ld-fav-panel-group-name {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .ld-fav-panel-group-count {
            flex: none;
            padding: 1px 8px;
            border-radius: 10px;
            background: color-mix(in srgb, var(--secondary, #fff) 92%, var(--primary, #222));
            font-weight: 400;
        }
        .ld-fav-panel-item-preview {
            min-width: 0;
            margin: -1px 0 7px;
            overflow: hidden;
            color: var(--primary-medium, #888);
            font-size: 12px;
            line-height: 1.35;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            white-space: normal;
        }
        .ld-fav-panel-item-meta {
            display: flex;
            gap: 8px;
            align-items: center;
            flex-wrap: wrap;
        }
        .ld-fav-panel-item-status {
            padding: 2px 8px;
            border: 1px solid color-mix(in srgb, var(--danger, #d1453b) 32%, transparent);
            border-radius: 4px;
            background: color-mix(in srgb, var(--danger, #d1453b) 12%, transparent);
            color: var(--danger, #d1453b);
            font-size: 12px;
            font-weight: 600;
        }
        .ld-fav-panel-item-category {
            font-size: 12px;
            color: var(--primary, #333);
            background: color-mix(in srgb, var(--secondary, #fff) 94%, var(--primary, #222));
            padding: 2px 8px;
            border-radius: 4px;
            border: 1px solid var(--primary-low, #ddd);
            border: 1px solid color-mix(in srgb, var(--secondary, #fff) 90%, var(--primary, #222));
        }
        .ld-fav-panel-item-folder {
            font-size: 12px;
            color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1));
            padding: 2px 8px;
            border-radius: 4px;
        }
        .ld-fav-panel-item-date {
            font-size: 12px;
            color: var(--primary-medium, #888);
        }
        .ld-fav-panel-item.dragging {
            opacity: 0.5;
            border-color: var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
        }
        .ld-fav-panel-folder.drag-over {
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
            border: none;
            outline: 2px dashed var(--ld-theme-color, #e5573c);
            outline-offset: -2px;
        }
        .ld-fav-bookmark-btn {
            background: none;
            border: none;
            cursor: pointer;
            padding: 8px 6px;
            color: var(--primary-medium, #888);
            font-size: 24px;
            line-height: 1;
            opacity: 0.6;
            transition: opacity 0.2s, color 0.2s;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            vertical-align: middle;
            height: 100%;
        }
        tr.bookmark-list-item td:last-child {
            vertical-align: middle !important;
        }
        .ld-fav-bookmark-btn:hover {
            opacity: 1;
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-bookmark-btn.favorited {
            color: var(--ld-theme-color, #e5573c);
            opacity: 1;
        }
        .ld-fav-bookmark-import-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            height: 36px;
            box-sizing: border-box;
            border: 1px solid var(--ld-theme-color, #e5573c);
            background: var(--ld-theme-color, #e5573c);
            color: #fff;
            border-radius: 8px;
            cursor: pointer;
            padding: 0 14px;
            font-size: 13px;
            font-weight: 600;
            line-height: 1;
            white-space: nowrap;
            box-shadow: 0 3px 10px var(--ld-theme-bg-light, rgba(229, 87, 60, 0.16));
            transition: filter 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
        }
        .ld-fav-bookmark-import-btn:hover {
            transform: translateY(-1px);
            filter: brightness(1.05);
            box-shadow: 0 5px 14px var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
        }
        .ld-fav-bookmark-import-btn:active {
            transform: translateY(0);
            filter: brightness(0.96);
        }
        .ld-fav-bookmark-import-btn:disabled {
            cursor: not-allowed;
            opacity: 0.55;
            transform: none;
        }
        #ld-fav-bulk-import-dialog {
            width: min(228px, calc(100vw - 24px));
            box-sizing: border-box;
        }
        #ld-fav-bulk-import-dialog.show {
            max-height: none;
            overflow: visible;
        }
        .ld-fav-bulk-import-field {
            width: 100%;
            box-sizing: border-box;
            padding: 8px;
            border: 1px solid var(--primary-low, #ddd);
            background: var(--secondary, #fff);
            color: var(--primary, #333);
            border-radius: 4px;
            margin-bottom: 8px;
            outline: none;
        }
        .ld-fav-bulk-import-folders {
            margin-bottom: 8px;
        }
        .ld-fav-bulk-import-folder-list {
            max-height: 240px;
            overflow-y: auto;
        }
        .ld-fav-bulk-import-folders .ld-fav-folder-item,
        .ld-fav-bulk-import-folders .ld-fav-new-folder {
            font-size: 14px;
        }
        .ld-fav-bulk-import-folders .ld-fav-new-folder.active {
            background: var(--ld-theme-bg-dark, rgba(229, 87, 60, 0.2));
            color: var(--ld-theme-color, #e5573c);
        }
        .ld-fav-bulk-import-folders.disabled .ld-fav-folder-item,
        .ld-fav-bulk-import-folders.disabled .ld-fav-new-folder {
            opacity: 0.6;
            pointer-events: none;
        }
        .ld-fav-toast {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 10050;
            padding: 10px 14px;
            border-radius: 8px;
            background: rgba(32, 32, 32, 0.92);
            color: #fff;
            font-size: 13px;
            line-height: 1.4;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
            opacity: 0;
            transform: translateY(8px);
            pointer-events: none;
            transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .ld-fav-toast.show {
            opacity: 1;
            transform: translateY(0);
        }
    `);

    function createDialogs() {
        const addDialog = document.createElement('div');
        addDialog.id = 'ld-fav-add-dialog';
        addDialog.className = 'ld-fav-dialog';
        addDialog.inert = true;
        addDialog.innerHTML = `
            <div id="ld-fav-folder-list"></div>
            <button type="button" class="ld-fav-new-folder" id="ld-fav-new-folder-btn">+ 新建收藏夹</button>
        `;
        document.body.appendChild(addDialog);

        const newFolderDialog = document.createElement('div');
        newFolderDialog.id = 'ld-fav-new-folder-dialog';
        newFolderDialog.className = 'ld-fav-dialog';
        newFolderDialog.innerHTML = `
            <input type="text" id="ld-fav-new-folder-name" placeholder="收藏夹名称" style="width:100%;padding:8px;border:1px solid var(--primary-low,#ddd);border-radius:4px;margin-bottom:4px;font-size:14px;outline:none;">
            <div id="ld-fav-new-folder-error" style="display:none;font-size:12px;color:#e5573c;margin-bottom:8px;">收藏夹已存在</div>
            <div style="display:flex;gap:8px;">
                <button class="ld-fav-btn-secondary" id="ld-fav-new-folder-cancel" style="flex:1;padding:6px 12px;border:1px solid var(--primary-low,#ddd);background:var(--secondary,#fff);border-radius:4px;cursor:pointer;">取消</button>
                <button class="ld-fav-btn-primary" id="ld-fav-new-folder-confirm" style="flex:1;padding:6px 12px;border:none;background:var(--ld-theme-color,#e5573c);color:white;border-radius:4px;cursor:pointer;">创建</button>
            </div>
        `;
        document.body.appendChild(newFolderDialog);

        const bulkImportDialog = document.createElement('div');
        bulkImportDialog.id = 'ld-fav-bulk-import-dialog';
        bulkImportDialog.className = 'ld-fav-dialog';
        bulkImportDialog.innerHTML = `
            <div class="ld-fav-bulk-import-folders" id="ld-fav-bulk-import-folder" data-value="">
                <div class="ld-fav-bulk-import-folder-list" id="ld-fav-bulk-import-folder-list" role="listbox" aria-label="&#x9009;&#x62E9;&#x6536;&#x85CF;&#x5939;"></div>
                <div class="ld-fav-new-folder" id="ld-fav-bulk-import-new-folder-btn">+ &#x65B0;&#x5EFA;&#x6536;&#x85CF;&#x5939;</div>
                <input class="ld-fav-bulk-import-field" id="ld-fav-bulk-import-new-folder" type="text" placeholder="&#x65B0;&#x6536;&#x85CF;&#x5939;&#x540D;&#x79F0;" style="display:none;">
            </div>
            <div class="ld-fav-dialog-actions">
                <button class="ld-fav-btn-secondary" id="ld-fav-bulk-import-cancel">&#x53D6;&#x6D88;</button>
                <button class="ld-fav-btn-primary" id="ld-fav-bulk-import-confirm">&#x5F00;&#x59CB;&#x5BFC;&#x5165;</button>
            </div>
        `;
        document.body.appendChild(bulkImportDialog);

        createFavoritesPanel();
    }

    let currentPanelFolder = '全部';
    let currentPanelCategory = null;
    let currentPanelPage = 1;
    let panelPageSize = getPanelPageSize();
    let panelSortOrder = getPanelSortOrder();
    let pendingFavorite = null;
    let isHoverDialog = false;
    let suppressPanelItemEnterAnimation = false;
    let addDialogCloseTimer = null;
    let panelBulkMoveMenuOpen = false;
    let currentPanelPageItemIds = [];
    const panelSelectedFavoriteIds = new Set();

    let addDialogPositionFrame = null;

    function updateAddDialogPosition() {
        const dialog = document.getElementById('ld-fav-add-dialog');
        const triggerBtn = pendingFavorite?._triggerBtn;
        if (!dialog?.classList.contains('show') || !triggerBtn?.isConnected) return;
        const rect = triggerBtn.getBoundingClientRect();
        const margin = 12;
        const gap = 5;
        const height = Math.min(dialog.scrollHeight + 4, 300, window.innerHeight - margin * 2);
        const below = window.innerHeight - rect.bottom - gap - margin;
        const above = rect.top - gap - margin;
        const preferredTop = below < height && above > below
            ? rect.top - gap - height : rect.bottom + gap;
        dialog.style.position = 'fixed';
        dialog.style.top = Math.max(margin, Math.min(preferredTop, window.innerHeight - height - margin)) + 'px';
        dialog.style.left = Math.max(margin, Math.min(rect.right - dialog.offsetWidth, window.innerWidth - dialog.offsetWidth - margin)) + 'px';
        dialog.style.right = 'auto';
    }

    function scheduleAddDialogPosition() {
        if (addDialogPositionFrame !== null) return;
        addDialogPositionFrame = requestAnimationFrame(() => {
            addDialogPositionFrame = null;
            updateAddDialogPosition();
        });
    }

    function containDialogWheel(event) {
        if (event.ctrlKey || !event.currentTarget.classList.contains('show')) return;
        const dialog = event.currentTarget;
        const atTop = dialog.scrollTop <= 0;
        const atBottom = dialog.scrollTop + dialog.clientHeight >= dialog.scrollHeight - 1;
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
            (event.deltaY < 0 && atTop) || (event.deltaY > 0 && atBottom)) {
            event.preventDefault();
        }
    }

    function clearAddDialogCloseTimer() {
        if (!addDialogCloseTimer) return;
        clearTimeout(addDialogCloseTimer);
        addDialogCloseTimer = null;
    }

    function showAddDialog(topicInfo, referenceElement) {
        clearAddDialogCloseTimer();
        if (pendingFavorite?._triggerBtn !== referenceElement) hideAddDialog();
        const favoriteInfo = { ...topicInfo, _triggerBtn: referenceElement };
        pendingFavorite = favoriteInfo;
        isHoverDialog = false;
        const dialog = document.getElementById('ld-fav-add-dialog');
        const btn = referenceElement;
        const folderList = document.getElementById('ld-fav-folder-list');
        let folders = getFolders();
        const mode = getMode();

        let defaultFolder = '默认收藏';
        if (mode === 'auto' && favoriteInfo.category) {
            const matchFolder = folders.find(f =>
                f.includes(favoriteInfo.category) || favoriteInfo.category.includes(f)
            );
            if (matchFolder) {
                defaultFolder = matchFolder;
            } else {
                folders.push(favoriteInfo.category);
                saveFolders(folders);
                defaultFolder = favoriteInfo.category;
            }
        }

        renderFolderChoices(folderList, folders, defaultFolder);

        folderList.querySelectorAll('.ld-fav-folder-item').forEach(item => {
            item.addEventListener('click', () => {
                const folder = item.dataset.folder;
                const { _triggerBtn, ...cleanInfo } = favoriteInfo;
                const favorites = getFavorites();
                const now = Date.now();
                favorites[cleanInfo.id] = {
                    ...cleanInfo,
                    folder: folder,
                    updatedAt: now
                };
                saveFavorites(favorites);
                if (_triggerBtn?.classList.contains('ld-fav-bookmark-btn')) {
                    updateBookmarkBtnState(_triggerBtn, cleanInfo, favorites);
                }
                pendingFavorite = null;
                hideAddDialog();
                insertPostFavButtons();
                insertBookmarkFavButtons();
                insertTopicListFavBadges();
            });
        });

        document.getElementById('ld-fav-new-folder-btn').onclick = () => {
            showNewFolderDialog(btn);
        };

        if (btn) {
            const rect = btn.getBoundingClientRect();
            dialog.style.position = 'fixed';
            dialog.style.top = (rect.bottom + 5) + 'px';
            dialog.style.right = (window.innerWidth - rect.right) + 'px';
            dialog.style.left = 'auto';
        }

        dialog.inert = false;
        dialog.classList.add('show');
        updateAddDialogPosition();
        scheduleAddDialogPosition();
        ensureSelectedFolderVisible(dialog);
    }

    function hideAddDialog(skipAutoSave) {
        clearAddDialogCloseTimer();
        const dialog = document.getElementById('ld-fav-add-dialog');
        const newFolderDialog = document.getElementById('ld-fav-new-folder-dialog');
        if (!skipAutoSave && !isHoverDialog && dialog.classList.contains('show') && pendingFavorite && !newFolderDialog.classList.contains('show')) {
            const mode = getMode();
            let folder = '默认收藏';
            if (mode === 'auto' && pendingFavorite.category) {
                const folders = getFolders();
                const matchFolder = folders.find(f =>
                    f.includes(pendingFavorite.category) || pendingFavorite.category.includes(f)
                );
                if (matchFolder) {
                    folder = matchFolder;
                } else {
                    folders.push(pendingFavorite.category);
                    saveFolders(folders);
                    folder = pendingFavorite.category;
                }
            }

            const triggerBtn = pendingFavorite._triggerBtn;
            const tid = pendingFavorite.topicId || pendingFavorite.id.split('_')[0];
            const { _triggerBtn, ...cleanFav } = pendingFavorite;
            const favorites = getFavorites();
            favorites[cleanFav.id] = {
                ...cleanFav,
                folder: folder,
                updatedAt: Date.now()
            };
            saveFavorites(favorites);
            insertPostFavButtons();
            insertBookmarkFavButtons();
            insertTopicListFavBadges();
            if (triggerBtn?.classList.contains('ld-fav-bookmark-btn')) updateBookmarkBtnState(triggerBtn, cleanFav, favorites);
        }

        const trigger = pendingFavorite?._triggerBtn;
        if (trigger?.hasAttribute('aria-expanded')) trigger.setAttribute('aria-expanded', 'false');
        pendingFavorite = null;
        dialog.classList.remove('show');
        dialog.inert = true;
        isHoverDialog = false;
    }

    function renderFolderChoices(list, folders, selectedFolder) {
        list.replaceChildren(...folders.map(folder => {
            const option = document.createElement('button');
            option.type = 'button';
            option.className = 'ld-fav-folder-item';
            option.dataset.folder = folder;
            option.textContent = folder;
            option.classList.toggle('selected', folder === selectedFolder);
            if (folder === selectedFolder) option.setAttribute('aria-current', 'true');
            return option;
        }));
    }

    function scrollDialogOptionIntoView(dialog, option) {
        if (!dialog || !option) return;
        const viewportHeight = Math.max(dialog.clientHeight, Math.min(300, window.innerHeight - 24));
        const optionTop = option.offsetTop;
        const optionBottom = optionTop + option.offsetHeight;
        const padding = 8;
        if (optionTop < dialog.scrollTop + padding) {
            dialog.scrollTop = Math.max(0, optionTop - padding);
        } else if (optionBottom > dialog.scrollTop + viewportHeight - padding) {
            dialog.scrollTop = Math.max(0, optionBottom - viewportHeight + padding);
        }
    }

    function ensureSelectedFolderVisible(dialog) {
        if (!dialog?.classList.contains('show')) return;
        const selectedOption = dialog.querySelector('#ld-fav-folder-list .selected');
        if (!selectedOption) return;
        dialog._selectedScrollCleanup?.();
        scrollDialogOptionIntoView(dialog, selectedOption);
        requestAnimationFrame(() => {
            if (dialog.classList.contains('show')) scrollDialogOptionIntoView(dialog, selectedOption);
        });
        const onTransitionEnd = (event) => {
            if (event.target !== dialog || event.propertyName !== 'max-height') return;
            cleanup();
            if (dialog.classList.contains('show')) scrollDialogOptionIntoView(dialog, selectedOption);
        };
        const cleanup = () => {
            dialog.removeEventListener('transitionend', onTransitionEnd);
            if (dialog._selectedScrollCleanup === cleanup) dialog._selectedScrollCleanup = null;
        };
        dialog._selectedScrollCleanup = cleanup;
        dialog.addEventListener('transitionend', onTransitionEnd);
    }

    function showChangeFolderDialog(favItem, referenceElement) {
        clearAddDialogCloseTimer();
        if (pendingFavorite?._triggerBtn !== referenceElement) hideAddDialog();
        isHoverDialog = true;
        pendingFavorite = { ...favItem, _triggerBtn: referenceElement };
        const dialog = document.getElementById('ld-fav-add-dialog');
        const btn = referenceElement;
        const folderList = document.getElementById('ld-fav-folder-list');
        const folders = getFolders();

        renderFolderChoices(folderList, folders, favItem.folder || defaultFolders[0]);

        folderList.querySelectorAll('.ld-fav-folder-item').forEach(item => {
            item.addEventListener('click', () => {
                const folder = item.dataset.folder;
                const favorites = getFavorites();
                if (favorites[favItem.id]) {
                    favorites[favItem.id].folder = folder;
                    favorites[favItem.id].updatedAt = Date.now();
                    saveFavorites(favorites);
                    const restoreFocus = folderList.contains(document.activeElement);
                    hideAddDialog(true);
                    insertPostFavButtons();
                    insertBookmarkFavButtons();
                    insertTopicListFavBadges();
                    if (restoreFocus) btn?.focus({ preventScroll: true });
                }
            });
        });

        const newFolderBtn = document.getElementById('ld-fav-new-folder-btn');
        newFolderBtn.onclick = () => {
            showNewFolderDialog(btn);
        };

        if (btn) {
            const rect = btn.getBoundingClientRect();
            dialog.style.position = 'fixed';
            dialog.style.top = (rect.bottom + 5) + 'px';
            dialog.style.right = (window.innerWidth - rect.right) + 'px';
            dialog.style.left = 'auto';
        }

        dialog.inert = false;
        dialog.classList.add('show');
        updateAddDialogPosition();
        scheduleAddDialogPosition();
        ensureSelectedFolderVisible(dialog);
    }

    function showNewFolderDialog(referenceElement) {
        const dialog = document.getElementById('ld-fav-new-folder-dialog');
        const input = document.getElementById('ld-fav-new-folder-name');
        input.value = '';

        dialog.style.position = 'fixed';
        if (referenceElement) {
            const rect = referenceElement.getBoundingClientRect();
            dialog.style.top = (rect.bottom + 5) + 'px';
            dialog.style.left = rect.left + 'px';
            dialog.style.transform = 'none';
        } else {
            dialog.style.top = '50%';
            dialog.style.left = '50%';
            dialog.style.transform = 'translate(-50%, -50%)';
        }

        clearNewFolderError();
        dialog.classList.add('show');
        input.focus();

        input.oninput = () => clearNewFolderError();
        input.onkeydown = (e) => {
            if (e.key === 'Enter') { e.preventDefault(); createNewFolder(); }
            if (e.key === 'Escape') { e.preventDefault(); hideNewFolderDialog(); }
        };
    }

    function hideNewFolderDialog() {
        const dialog = document.getElementById('ld-fav-new-folder-dialog');
        if (!dialog.classList.contains('show')) return;
        const restoreFocus = dialog.contains(document.activeElement);
        dialog.classList.remove('show');
        if (restoreFocus && document.getElementById('ld-fav-add-dialog').classList.contains('show')) {
            document.getElementById('ld-fav-new-folder-btn').focus({ preventScroll: true });
        }
    }

    function showNewFolderError(msg) {
        const input = document.getElementById('ld-fav-new-folder-name');
        const error = document.getElementById('ld-fav-new-folder-error');
        if (input) input.style.borderColor = '#e5573c';
        if (error) { error.textContent = msg; error.style.display = 'block'; }
    }

    function clearNewFolderError() {
        const input = document.getElementById('ld-fav-new-folder-name');
        const error = document.getElementById('ld-fav-new-folder-error');
        if (input) input.style.borderColor = '';
        if (error) error.style.display = 'none';
    }

    function createNewFolder() {
        const input = document.getElementById('ld-fav-new-folder-name');
        const name = input.value.trim();
        if (!name) return;

        const folders = getFolders();
        if (folders.includes(name)) {
            showNewFolderError('收藏夹已存在');
            return;
        }

        folders.push(name);
        saveFolders(folders);
        hideNewFolderDialog();

        if (pendingFavorite) {
            const triggerBtn = pendingFavorite._triggerBtn;
            const tid = pendingFavorite.topicId || pendingFavorite.id.split('_')[0];
            const { _triggerBtn, ...cleanFav } = pendingFavorite;
            const favorites = getFavorites();
            const favorite = isHoverDialog ? favorites[cleanFav.id] : cleanFav;
            if (favorite) {
                favorites[cleanFav.id] = { ...favorite, folder: name, updatedAt: Date.now() };
                saveFavorites(favorites);
            }
            if (triggerBtn?.classList.contains('ld-fav-bookmark-btn')) updateBookmarkBtnState(triggerBtn, cleanFav, favorites);
            hideAddDialog(true);
            insertPostFavButtons();
            insertBookmarkFavButtons();
            insertTopicListFavBadges();
            triggerBtn?.focus({ preventScroll: true });
        }
    }

    function showConfirmDialog(title, onConfirm, referenceElement) {
        const dialog = document.getElementById('ld-fav-confirm-dialog');
        const titleEl = document.getElementById('ld-fav-confirm-title');
        const cancelBtn = document.getElementById('ld-fav-confirm-cancel');
        const okBtn = document.getElementById('ld-fav-confirm-ok');

        dialog._cleanup?.();

        titleEl.textContent = title;
        if (referenceElement) {
            const rect = referenceElement.getBoundingClientRect();
            dialog.style.position = 'fixed';
            dialog.style.left = 'auto';
            dialog.style.right = `${Math.max(12, window.innerWidth - rect.right)}px`;
            dialog.style.top = `${rect.bottom + 8}px`;
        } else {
            dialog.style.position = 'absolute';
            dialog.style.top = '';
            dialog.style.left = '';
            dialog.style.right = '';
        }
        dialog.classList.add('show');

        if (referenceElement) {
            requestAnimationFrame(() => {
                const rect = referenceElement.getBoundingClientRect();
                const dialogHeight = dialog.offsetHeight;
                const top = Math.min(rect.bottom + 8, window.innerHeight - dialogHeight - 12);
                const left = Math.max(12, Math.min(
                    rect.right - dialog.offsetWidth,
                    window.innerWidth - dialog.offsetWidth - 12
                ));
                dialog.style.top = `${Math.max(12, top)}px`;
                dialog.style.left = `${left}px`;
                dialog.style.right = 'auto';
            });
        }

        const cleanup = () => {
            cancelBtn.removeEventListener('click', hideDialog);
            okBtn.removeEventListener('click', handleConfirm);
            if (dialog._cleanup === cleanup) dialog._cleanup = null;
        };

        const hideDialog = () => {
            dialog.classList.remove('show');
            cleanup();
        };

        const handleConfirm = () => {
            hideDialog();
            onConfirm();
        };

        dialog._cleanup = cleanup;
        cancelBtn.addEventListener('click', hideDialog);
        okBtn.addEventListener('click', handleConfirm);
    }

    function showInputDialog(title, defaultValue, onConfirm) {
        const dialog = document.getElementById('ld-fav-input-dialog');
        const titleEl = document.getElementById('ld-fav-input-title');
        const input = document.getElementById('ld-fav-input-field');
        const cancelBtn = document.getElementById('ld-fav-input-cancel');
        const okBtn = document.getElementById('ld-fav-input-ok');

        dialog._cleanup?.();

        titleEl.textContent = title;
        input.value = defaultValue || '';
        input.classList.remove('error');
        const errorEl = document.getElementById('ld-fav-input-error');
        if (errorEl) errorEl.style.display = 'none';
        dialog.classList.add('show');
        input.focus();
        input.select();

        const cleanup = () => {
            cancelBtn.removeEventListener('click', hideDialog);
            okBtn.removeEventListener('click', handleConfirm);
            input.removeEventListener('keydown', handleKeydown);
            if (dialog._cleanup === cleanup) dialog._cleanup = null;
        };

        const hideDialog = () => {
            dialog.classList.remove('show');
            input.classList.remove('error');
            const err = document.getElementById('ld-fav-input-error');
            if (err) err.style.display = 'none';
            cleanup();
        };

        const handleConfirm = () => {
            const value = input.value.trim();
            if (value) {
                const close = onConfirm(value);
                if (close !== false) hideDialog();
            }
        };

        const handleKeydown = (e) => {
            if (e.key === 'Enter') handleConfirm();
            if (e.key === 'Escape') hideDialog();
        };

        dialog._cleanup = cleanup;
        cancelBtn.addEventListener('click', hideDialog);
        okBtn.addEventListener('click', handleConfirm);
        input.addEventListener('keydown', handleKeydown);
    }

    // 面板内这次滚轮有没有容器能吃掉：从事件目标往上一层层看，遇到能继续滚的
    // 滚动容器就算有。返回 false 表示这次滚动会沿着滚动链穿到背景页面
    function canPanelConsumeWheel(target, deltaX, deltaY) {
        const vertical = Math.abs(deltaY) >= Math.abs(deltaX);
        const delta = vertical ? deltaY : deltaX;
        if (!delta) return false;

        let el = target instanceof Element ? target : null;
        while (el && el.id !== 'ld-fav-panel') {
            const style = getComputedStyle(el);
            const overflow = vertical ? style.overflowY : style.overflowX;
            if (overflow === 'auto' || overflow === 'scroll' || overflow === 'overlay') {
                const position = vertical ? el.scrollTop : el.scrollLeft;
                const max = vertical ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
                if (max > 1 && (delta < 0 ? position > 0 : position < max - 1)) return true;
            }
            el = el.parentElement;
        }
        return false;
    }

    function createFavoritesPanel() {
        const panel = document.createElement('div');
        panel.id = 'ld-fav-panel';
        panel.innerHTML = `
            <div class="ld-fav-panel-body">
                <button class="ld-fav-panel-close" id="ld-fav-panel-close" type="button" title="关闭收藏夹" aria-label="关闭收藏夹">&times;</button>
                <div class="ld-fav-panel-sidebar" id="ld-fav-panel-sidebar"></div>
                <div class="ld-fav-panel-content" id="ld-fav-panel-content"></div>
            </div>
            <div class="ld-fav-inline-dialog" id="ld-fav-confirm-dialog">
                <div class="ld-fav-inline-dialog-title" id="ld-fav-confirm-title"></div>
                <div class="ld-fav-inline-dialog-actions">
                    <button class="ld-fav-inline-dialog-btn cancel" id="ld-fav-confirm-cancel">取消</button>
                    <button class="ld-fav-inline-dialog-btn confirm" id="ld-fav-confirm-ok">确定</button>
                </div>
            </div>
            <div class="ld-fav-inline-dialog" id="ld-fav-input-dialog">
                <div class="ld-fav-inline-dialog-title" id="ld-fav-input-title"></div>
                <input class="ld-fav-inline-dialog-input" id="ld-fav-input-field" type="text">
                <div id="ld-fav-input-error" style="display:none;font-size:12px;color:#e5573c;margin-bottom:8px;">收藏夹已存在</div>
                <div class="ld-fav-inline-dialog-actions">
                    <button class="ld-fav-inline-dialog-btn cancel" id="ld-fav-input-cancel">取消</button>
                    <button class="ld-fav-inline-dialog-btn confirm" id="ld-fav-input-ok">确定</button>
                </div>
            </div>
        `;
        document.body.appendChild(panel);

        document.getElementById('ld-fav-panel-close').addEventListener('click', hideFavoritesPanel);
        panel.addEventListener('click', (e) => {
            if (e.target === panel) hideFavoritesPanel();
        });
        // overscroll-behavior 只覆盖面板内的滚动容器；遮罩区（以及不支持该属性的
        // 浏览器）还得靠这里兜底，否则滚轮会带着背景页面一起滚
        panel.addEventListener('wheel', (e) => {
            if (e.ctrlKey || e.defaultPrevented) return;
            if (!canPanelConsumeWheel(e.target, e.deltaX, e.deltaY)) e.preventDefault();
        }, { passive: false });

        return panel;
    }

    function getItemCategoryName(item) {
        return String(item && item.category || '').trim() || '未分类';
    }

    // 分类顺序取站内分类表（/site.json 的 position 顺序：父分类紧跟其 Lv1/Lv2/Lv3），
    // 本地缓存一份供同步排序使用，首屏拿不到时先用缓存、拿到后再重绘一次
    let categoryOrderIndex = new Map();
    let categoryOrderNames = [];
    let categoryOrderPromise = null;

    function readCachedCategoryOrder() {
        try {
            const raw = GM_getValue(CATEGORY_ORDER_KEY, '');
            const names = typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
            return Array.isArray(names) ? names.map(name => String(name)).filter(Boolean) : [];
        } catch (error) {
            return [];
        }
    }

    function applyCategoryOrder(names) {
        categoryOrderNames = names;
        categoryOrderIndex = new Map();
        names.forEach((name, index) => {
            if (!categoryOrderIndex.has(name)) categoryOrderIndex.set(name, index);
        });
    }

    // 站内分类表里没有的分类（含「未分类」）排在最后，其余按站内顺序
    function getCategoryOrderIndex(name) {
        const index = categoryOrderIndex.get(name);
        return index === undefined ? -1 : index;
    }

    function compareCategoryNames(a, b) {
        const indexA = getCategoryOrderIndex(a);
        const indexB = getCategoryOrderIndex(b);
        if (indexA !== indexB) {
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return indexA - indexB;
        }
        return a.localeCompare(b, 'zh');
    }

    function getPanelCategoryGroups(folder, cachedFavorites) {
        const counts = new Map();
        Object.values(cachedFavorites || getFavorites()).forEach(item => {
            if (item.folder !== folder) return;
            const name = getItemCategoryName(item);
            counts.set(name, (counts.get(name) || 0) + 1);
        });
        return [...counts.entries()]
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => compareCategoryNames(a.name, b.name));
    }

    function compareByAddedAt(a, b) {
        const diff = (b.addedAt || 0) - (a.addedAt || 0);
        return panelSortOrder === 'asc' ? -diff : diff;
    }

    // 默认收藏夹里同一分类的帖子聚在一起，分类间按站内顺序，同分类内按所选时间顺序
    function comparePanelItems(a, b) {
        const order = compareCategoryNames(getItemCategoryName(a), getItemCategoryName(b));
        if (order !== 0) return order;
        return compareByAddedAt(a, b);
    }

    function refreshPanelForCategoryOrder() {
        const panel = document.getElementById('ld-fav-panel');
        const sidebar = document.getElementById('ld-fav-panel-sidebar');
        if (!panel || !panel.classList.contains('show') || !sidebar) return;
        // 重命名输入框打开或正在拖拽时不动 DOM
        if (sidebar.querySelector('.ld-fav-panel-rename-input') || sidebar.querySelector('.dragging')) return;

        renderPanelSidebar(currentPanelFolder || '全部');
        const wasSuppressed = suppressPanelItemEnterAnimation;
        suppressPanelItemEnterAnimation = true;
        renderPanelContent(currentPanelFolder || '全部');
        suppressPanelItemEnterAnimation = wasSuppressed;
    }

    function loadCategoryOrder() {
        if (categoryOrderPromise) return categoryOrderPromise;
        const cached = readCachedCategoryOrder();
        if (cached.length) applyCategoryOrder(cached);

        categoryOrderPromise = getSiteCategoryNames().then(() => {
            if (siteCategoryOrder.length === 0) return;
            if (siteCategoryOrder.join('\n') === categoryOrderNames.join('\n')) return;
            applyCategoryOrder(siteCategoryOrder);
            GM_setValue(CATEGORY_ORDER_KEY, JSON.stringify(siteCategoryOrder));
            refreshPanelForCategoryOrder();
        });
        return categoryOrderPromise;
    }

    // 分类筛选只对默认收藏夹有效；分类不存在时自动回退到整个收藏夹
    function normalizePanelCategory(folder, cachedFavorites) {
        if (!currentPanelCategory) return;
        const folderName = folder || currentPanelFolder || '全部';
        if (folderName !== defaultFolders[0] ||
            !getPanelCategoryGroups(folderName, cachedFavorites).some(group => group.name === currentPanelCategory)) {
            currentPanelCategory = null;
        }
    }

    function renderPanelSidebar(activeFolder) {
        const sidebar = document.getElementById('ld-fav-panel-sidebar');
        const folders = getFolders();
        const favorites = getFavoritesSnapshot();
        const favoriteValues = Object.values(favorites);
        const folderCounts = new Map();
        let deletedCount = 0;
        favoriteValues.forEach(f => {
            folderCounts.set(f.folder, (folderCounts.get(f.folder) || 0) + 1);
            if (f.contentStatus === 'deleted') deletedCount++;
        });

        const allCount = favoriteValues.length;
        const selected = activeFolder || currentPanelFolder || '全部';
        normalizePanelCategory(selected, favorites);

        let html = `
            <div class="ld-fav-panel-folder ${selected === '全部' ? 'active' : ''}" data-folder="全部" draggable="false">
                <span class="ld-fav-panel-folder-name">全部</span>
                <span class="ld-fav-panel-folder-count">${allCount}</span>
            </div>
            <div class="ld-fav-panel-folder ld-fav-panel-deleted-filter ${selected === DELETED_VIEW_KEY ? 'active' : ''}" data-folder="${DELETED_VIEW_KEY}" draggable="false">
                <span class="ld-fav-panel-folder-name">已删除内容</span>
                <span class="ld-fav-panel-folder-count">${deletedCount}</span>
            </div>
        `;

        folders.forEach((folder) => {
            const count = folderCounts.get(folder) || 0;
            const isDefault = defaultFolders.includes(folder);
            const isFolderActive = folder === selected && !currentPanelCategory;
            html += `
                <div class="ld-fav-panel-folder ${isFolderActive ? 'active' : ''}" data-folder="${escapeHtml(folder)}" draggable="true">
                    <span class="ld-fav-panel-folder-drag-handle">⠿</span>
                    <span class="ld-fav-panel-folder-name">${escapeHtml(folder)}</span>
                    <span class="ld-fav-panel-folder-count">${count}</span>
                    ${!isDefault ? `<div class="ld-fav-panel-folder-actions">
                        <button class="ld-fav-panel-folder-btn rename" data-folder="${escapeHtml(folder)}" title="重命名">&#9998;</button>
                        <button class="ld-fav-panel-folder-btn delete" data-folder="${escapeHtml(folder)}" title="删除">&times;</button>
                    </div>` : ''}
                </div>
            `;

            if (!isDefault) return;

            // 默认收藏夹按分类列出子项，只显示该收藏夹内实际存在的分类
            getPanelCategoryGroups(folder, favorites).forEach(group => {
                const isCategoryActive = folder === selected && currentPanelCategory === group.name;
                html += `
                    <div class="ld-fav-panel-category ${isCategoryActive ? 'active' : ''}" data-folder="${escapeHtml(folder)}" data-category="${escapeHtml(group.name)}">
                        <span class="ld-fav-panel-category-name">${escapeHtml(group.name)}</span>
                        <span class="ld-fav-panel-category-count">${group.count}</span>
                    </div>
                `;
            });
        });

        html += `
            <div class="ld-fav-panel-add-folder" id="ld-fav-panel-add-folder">+ 新建收藏夹</div>
            <div class="ld-fav-panel-settings" id="ld-fav-panel-settings">⚙ 设置</div>
        `;

        sidebar.innerHTML = html;

        sidebar.querySelectorAll('.ld-fav-panel-folder').forEach(item => {
            item.addEventListener('click', (e) => {
                if (e.target.closest('.ld-fav-panel-folder-btn')) return;
                currentPanelFolder = item.dataset.folder;
                currentPanelCategory = null;
                clearPanelSelection();
                currentPanelPage = 1;
                renderPanelSidebar(currentPanelFolder);
                const content = document.getElementById('ld-fav-panel-content');
                content.innerHTML = '';
                renderPanelContent(currentPanelFolder, '');
            });
        });

        sidebar.querySelectorAll('.ld-fav-panel-category').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const category = item.dataset.category;
                currentPanelFolder = item.dataset.folder;
                currentPanelCategory = currentPanelCategory === category ? null : category;
                clearPanelSelection();
                currentPanelPage = 1;
                renderPanelSidebar(currentPanelFolder);
                const content = document.getElementById('ld-fav-panel-content');
                content.innerHTML = '';
                renderPanelContent(currentPanelFolder, '');
            });
        });

        const folderItems = sidebar.querySelectorAll('.ld-fav-panel-folder[draggable="true"]');
        let draggedItem = null;

        folderItems.forEach(item => {
            item.addEventListener('dragstart', (e) => {
                draggedItem = item;
                item.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            });

            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
                draggedItem = null;
                folderItems.forEach(i => i.classList.remove('drag-over'));

                const newOrder = Array.from(sidebar.querySelectorAll('.ld-fav-panel-folder[draggable="true"]'))
                    .map(i => i.dataset.folder);
                saveFolders(newOrder);
                // 分类子项必须紧跟默认收藏夹，顺序变化后重绘保持结构一致
                if (newOrder.join('\n') !== folders.join('\n')) renderPanelSidebar(currentPanelFolder || '全部');
            });

            item.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                item.classList.add('drag-over');
            });

            item.addEventListener('dragleave', () => {
                item.classList.remove('drag-over');
            });

            item.addEventListener('drop', (e) => {
                e.preventDefault();
                item.classList.remove('drag-over');

                const favId = e.dataTransfer.getData('text/plain');
                if (favId) {
                    const panelListTransition = capturePanelListTransition();
                    const favorites = getFavorites();
                    if (favorites[favId]) {
                        favorites[favId].folder = item.dataset.folder;
                        favorites[favId].updatedAt = Date.now();
                        saveFavorites(favorites);
                        const activeFolder = currentPanelFolder || '全部';
                        renderPanelSidebar(activeFolder);
                        renderPanelContent(activeFolder);
                        finishPanelListTransition(panelListTransition);
                    } else {
                        suppressPanelItemEnterAnimation = false;
                    }
                    return;
                }

                if (draggedItem && draggedItem !== item) {
                    const allItems = Array.from(sidebar.querySelectorAll('.ld-fav-panel-folder[draggable="true"]'));
                    const draggedIndex = allItems.indexOf(draggedItem);
                    const targetIndex = allItems.indexOf(item);

                    if (draggedIndex < targetIndex) {
                        item.after(draggedItem);
                    } else {
                        item.before(draggedItem);
                    }
                }
            });
        });

        sidebar.querySelectorAll('.ld-fav-panel-folder-btn.rename').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const folder = btn.dataset.folder;
                const folderItem = btn.closest('.ld-fav-panel-folder');
                const nameSpan = folderItem.querySelector('.ld-fav-panel-folder-name');

                const input = document.createElement('input');
                input.className = 'ld-fav-panel-rename-input';
                input.value = folder;
                nameSpan.replaceWith(input);
                input.focus();
                input.select();

                let finished = false;
                const saveRename = () => {
                    if (finished) return;
                    finished = true;
                    const newName = input.value.trim();
                    if (newName && newName !== folder) {
                        const folders = getFolders();
                        if (folders.includes(newName)) {
                            showToast('收藏夹名称已存在');
                        } else {
                            const index = folders.indexOf(folder);
                            if (index !== -1) {
                                folders[index] = newName;
                                saveFolders(folders);

                                const favs = getFavorites();
                                const now = Date.now();
                                Object.values(favs).forEach(fav => {
                                    if (fav.folder === folder) {
                                        fav.folder = newName;
                                        fav.updatedAt = now;
                                    }
                                });
                                saveFavorites(favs);
                                if (currentPanelFolder === folder) currentPanelFolder = newName;
                                insertPostFavButtons();
                                insertTopicListFavBadges();
                            }
                        }
                    }
                    renderPanelSidebar(currentPanelFolder);
                    renderPanelContent(currentPanelFolder || '全部');
                };

                input.addEventListener('blur', saveRename);
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        saveRename();
                    }
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        finished = true;
                        renderPanelSidebar(currentPanelFolder);
                    }
                });
            });
        });

        sidebar.querySelectorAll('.ld-fav-panel-folder-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.stopImmediatePropagation();
                const folder = btn.dataset.folder;
                showConfirmDialog(`删除收藏夹"${folder}"会将其中的收藏内容都删除，是否确认删除？`, () => {
                    deleteFolderAndFavorites(folder);

                    if (currentPanelFolder === folder) currentPanelFolder = '全部';
                    renderPanelSidebar(currentPanelFolder);
                    const content = document.getElementById('ld-fav-panel-content');
                    content.innerHTML = '';
                    renderPanelContent(currentPanelFolder, '');
                }, btn);
            });
        });

        document.getElementById('ld-fav-panel-add-folder').addEventListener('click', (e) => {
            const rect = e.target.getBoundingClientRect();

            const dialog = document.getElementById('ld-fav-input-dialog');
            dialog.style.top = (rect.bottom + 5) + 'px';
            dialog.style.left = rect.left + 'px';

            showInputDialog('请输入收藏夹名称：', '', (name) => {
                const folders = getFolders();
                if (folders.includes(name)) {
                    const input = document.getElementById('ld-fav-input-field');
                    const errorEl = document.getElementById('ld-fav-input-error');
                    if (input) {
                        input.classList.add('error');
                        input.oninput = () => {
                            input.classList.remove('error');
                            if (errorEl) errorEl.style.display = 'none';
                        };
                    }
                    if (errorEl) errorEl.style.display = 'block';
                    return false;
                }
                folders.push(name);
                saveFolders(folders);
                renderPanelSidebar(currentPanelFolder);
            });
        });

        const settingsBtn = document.getElementById('ld-fav-panel-settings');

        settingsBtn.addEventListener('click', () => {
            sidebar.querySelectorAll('.ld-fav-panel-folder').forEach(i => i.classList.remove('active'));
            clearPanelSelection();
            renderSettingsContent();
        });
    }

    function renderSettingsContent() {
        const content = document.getElementById('ld-fav-panel-content');
        const currentTheme = getTheme();
        const currentMode = getMode();
        const currentDisplayMode = getDisplayMode();
        const currentContentPreviewMode = getContentPreviewMode();
        const currentPos = getButtonPosition();
        const githubToken = getGithubToken();
        const gistId = getGistId();
        const autoSyncEnabled = getAutoSyncEnabled();
        const mergeImportEnabled = getMergeImportEnabled();
        const lastSyncAt = getLastSyncAt();
        const lastSyncText = lastSyncAt ? `上次同步：${formatDateTime(lastSyncAt)}` : '尚未执行过 Gist 同步';

        let html = `
            <div class="ld-fav-settings-content">
                <h2 class="ld-fav-settings-header">设置</h2>
                <div class="ld-fav-settings-grid">
                    <section class="ld-fav-settings-section">
                        <div class="ld-fav-settings-title">外观</div>
                        <span class="ld-fav-settings-subtitle">显示模式</span>
                        <div class="ld-fav-display-options" id="ld-fav-display-options">
                            <label class="ld-fav-display-option">
                                <input type="radio" name="ld-fav-display-mode" value="system" ${currentDisplayMode === 'system' ? 'checked' : ''}>
                                <span>跟随网站</span>
                            </label>
                            <label class="ld-fav-display-option">
                                <input type="radio" name="ld-fav-display-mode" value="light" ${currentDisplayMode === 'light' ? 'checked' : ''}>
                                <span>浅色</span>
                            </label>
                            <label class="ld-fav-display-option">
                                <input type="radio" name="ld-fav-display-mode" value="dark" ${currentDisplayMode === 'dark' ? 'checked' : ''}>
                                <span>暗色</span>
                            </label>
                        </div>
                        <span class="ld-fav-settings-subtitle">内容预览</span>
                        <div class="ld-fav-mode-options" id="ld-fav-content-preview-options">
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-content-preview-mode" value="none" ${currentContentPreviewMode === 'none' ? 'checked' : ''}>
                                <span>不显示</span>
                            </label>
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-content-preview-mode" value="all" ${currentContentPreviewMode === 'all' ? 'checked' : ''}>
                                <span>显示</span>
                            </label>
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-content-preview-mode" value="replies" ${currentContentPreviewMode === 'replies' ? 'checked' : ''}>
                                <span>仅显示回复</span>
                            </label>
                        </div>
                        <span class="ld-fav-settings-subtitle">主题颜色</span>
                        <div class="ld-fav-theme-options" id="ld-fav-theme-options">
                            ${Object.entries(themes).map(([key, theme]) => `
                                <button class="ld-fav-theme-option ${key === currentTheme ? 'active' : ''}" type="button" data-theme="${key}" style="background-color: ${theme.color}" title="${theme.name}" aria-label="${theme.name}"></button>
                            `).join('')}
                        </div>
                    </section>

                    <section class="ld-fav-settings-section">
                        <div class="ld-fav-settings-title">收藏行为</div>
                        <span class="ld-fav-settings-subtitle">收藏模式</span>
                        <div class="ld-fav-mode-options" id="ld-fav-mode-options">
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-mode" value="default" ${currentMode === 'default' ? 'checked' : ''}>
                                <span>默认文件夹</span>
                            </label>
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-mode" value="auto" ${currentMode === 'auto' ? 'checked' : ''}>
                                <span>按分类自动归类</span>
                            </label>
                        </div>
                        <span class="ld-fav-settings-subtitle">收藏按钮位置</span>
                        <div class="ld-fav-mode-options" id="ld-fav-pos-options">
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-pos" value="like-left" ${currentPos === 'like-left' ? 'checked' : ''}>
                                <span>点赞按钮左边</span>
                            </label>
                            <label class="ld-fav-mode-option">
                                <input type="radio" name="ld-fav-pos" value="reply-right" ${currentPos === 'reply-right' ? 'checked' : ''}>
                                <span>回复按钮右边</span>
                            </label>
                        </div>
                    </section>

                    <section class="ld-fav-settings-section wide">
                    <div class="ld-fav-settings-title">同步与备份</div>
                    <div class="ld-fav-settings-desc">使用 GitHub Gist 在多设备间同步收藏数据，也可以通过 JSON 文件完成本地备份与恢复。</div>
                    <div class="ld-fav-settings-field">
                        <label class="ld-fav-settings-label">Personal Access Token</label>
                        <input type="password" class="ld-fav-settings-input" id="ld-fav-github-token"
                               placeholder="ghp_xxxxxxxxxxxx" value="${escapeHtml(githubToken)}">
                        <div class="ld-fav-settings-hint">
                            需要 gist 权限。<a href="https://github.com/settings/tokens/new?scopes=gist" target="_blank" rel="noopener noreferrer">创建 Token</a>
                        </div>
                    </div>
                    <div class="ld-fav-settings-field">
                        <details class="ld-fav-settings-advanced">
                            <summary>高级设置</summary>
                            <label class="ld-fav-settings-label">Gist ID (可选)</label>
                            <input type="text" class="ld-fav-settings-input" id="ld-fav-gist-id"
                                   placeholder="留空将自动查找/创建" value="${escapeHtml(gistId)}">
                            <div class="ld-fav-settings-hint">正常情况无需填写，系统会自动查找你的同步 Gist</div>
                        </details>
                    </div>
                    <div class="ld-fav-settings-actions">
                        <button class="ld-fav-settings-btn" id="ld-fav-save-token">保存设置</button>
                        <button class="ld-fav-settings-btn secondary" id="ld-fav-test-sync">测试连接</button>
                    </div>
                    <div class="ld-fav-settings-subsection">
                        <div class="ld-fav-settings-subsection-title">数据操作</div>
                        <div class="ld-fav-settings-desc">收藏数据默认保存在当前浏览器。更换浏览器、重装脚本管理器或清理扩展数据前，请先上传或导出备份。</div>
                        <div class="ld-fav-settings-action-grid">
                            <button class="ld-fav-settings-btn" id="ld-fav-upload-data">上传到 Gist</button>
                            <button class="ld-fav-settings-btn secondary" id="ld-fav-download-data">从 Gist 下载</button>
                            <button class="ld-fav-settings-btn secondary" id="ld-fav-export-data">导出 JSON 备份</button>
                            <button class="ld-fav-settings-btn secondary" id="ld-fav-import-data">导入 JSON 备份</button>
                        </div>
                        <label class="ld-fav-mode-option ld-fav-settings-sync-toggle">
                            <input type="checkbox" id="ld-fav-merge-import" ${mergeImportEnabled ? 'checked' : ''}>
                            <span>下载 Gist 或导入 JSON 时与本地数据合并（取消勾选则直接覆盖本地）</span>
                        </label>
                        <label class="ld-fav-mode-option ld-fav-settings-sync-toggle">
                            <input type="checkbox" id="ld-fav-auto-sync" ${autoSyncEnabled ? 'checked' : ''}>
                            <span>开启每日自动同步到 Gist（默认关闭，需要打开 linux.do 页面时才会执行）</span>
                        </label>
                        <div class="ld-fav-settings-last-sync" id="ld-fav-last-sync">${escapeHtml(lastSyncText)}</div>
                    </div>
                    <div class="ld-fav-settings-status" id="ld-fav-sync-status"></div>
                    </section>
                </div>
            </div>
        `;

        content.innerHTML = html;
        bindSettingsEvents();
    }

    function bindSettingsEvents() {
        const themeOptions = document.getElementById('ld-fav-theme-options');
        const modeOptions = document.querySelectorAll('#ld-fav-mode-options input[type="radio"]');
        const displayModeOptions = document.querySelectorAll('#ld-fav-display-options input[type="radio"]');
        const contentPreviewOptions = document.querySelectorAll('#ld-fav-content-preview-options input[type="radio"]');

        themeOptions.querySelectorAll('.ld-fav-theme-option').forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                saveTheme(theme);
                applyTheme(theme);
                themeOptions.querySelectorAll('.ld-fav-theme-option').forEach(o => o.classList.remove('active'));
                option.classList.add('active');
            });
        });

        modeOptions.forEach(option => {
            option.addEventListener('change', () => {
                saveMode(option.value);
            });
        });

        displayModeOptions.forEach(option => {
            option.addEventListener('change', () => {
                saveDisplayMode(option.value);
                applyDisplayMode(option.value);
            });
        });

        contentPreviewOptions.forEach(option => {
            option.addEventListener('change', () => {
                saveContentPreviewMode(option.value);
            });
        });

        const posOptions = document.querySelectorAll('#ld-fav-pos-options input[type="radio"]');
        posOptions.forEach(option => {
            option.addEventListener('change', () => {
                saveButtonPosition(option.value);
                insertPostFavButtons();
            });
        });

        document.getElementById('ld-fav-save-token').addEventListener('click', () => {
            const token = document.getElementById('ld-fav-github-token').value.trim();
            const gistId = document.getElementById('ld-fav-gist-id').value.trim();
            saveGithubToken(token);
            saveGistId(gistId);
            showSyncStatus('设置已保存', 'success');
        });

        document.getElementById('ld-fav-test-sync').addEventListener('click', async () => {
            const token = document.getElementById('ld-fav-github-token').value.trim();
            if (!token) {
                showSyncStatus('请先填写 Token', 'error');
                return;
            }
            showSyncStatus('测试中...', 'info');
            try {
                const response = await fetch('https://api.github.com/user', {
                    headers: { 'Authorization': `token ${token}` }
                });
                if (response.ok) {
                    const user = await response.json();
                    showSyncStatus(`连接成功: ${user.login}`, 'success');
                } else {
                    showSyncStatus('Token 无效或已过期', 'error');
                }
            } catch (e) {
                showSyncStatus('网络错误', 'error');
            }
        });

        document.getElementById('ld-fav-upload-data').addEventListener('click', () => uploadToGist());
        document.getElementById('ld-fav-download-data').addEventListener('click', downloadFromGist);
        document.getElementById('ld-fav-export-data').addEventListener('click', exportLocalBackup);
        document.getElementById('ld-fav-import-data').addEventListener('click', importLocalBackup);
        document.getElementById('ld-fav-merge-import').addEventListener('change', (e) => {
            saveMergeImportEnabled(e.target.checked);
            showSyncStatus(e.target.checked
                ? '已开启合并模式：下载或导入时将保留本地独有收藏'
                : '已切换为覆盖模式：下载或导入时将直接覆盖本地收藏', 'info');
        });
        document.getElementById('ld-fav-auto-sync').addEventListener('change', (e) => {
            saveAutoSyncEnabled(e.target.checked);
            showSyncStatus(e.target.checked
                ? '已开启每日自动同步：打开 linux.do 页面时会检查并上传'
                : '已关闭每日自动同步', 'success');
        });
    }

    function showSyncStatus(message, type) {
        const status = document.getElementById('ld-fav-sync-status');
        if (status) {
            status.textContent = message;
            status.className = `ld-fav-settings-status ${type}`;
        }
    }

    function createBackupData() {
        return {
            schemaVersion: SCHEMA_VERSION,
            favorites: getFavorites(),
            folders: getFolders(),
            theme: getTheme(),
            displayMode: getDisplayMode(),
            contentPreviewMode: getContentPreviewMode(),
            panelPageSize: getPanelPageSize(),
            mode: getMode(),
            buttonPosition: getButtonPosition(),
            exportedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    }

    function applyBackupData(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('备份文件格式无效');
        }
        if (data.folders != null && (!Array.isArray(data.folders) ||
            data.folders.some(folder => typeof folder !== 'string'))) {
            throw new Error('备份中的收藏夹格式无效');
        }
        if (data.favorites != null && (typeof data.favorites !== 'object' || Array.isArray(data.favorites) ||
            Object.values(data.favorites).some(item => !item || typeof item !== 'object' || Array.isArray(item) ||
                (item.url != null && typeof item.url !== 'string') ||
                (item.title != null && typeof item.title !== 'string')))) {
            throw new Error('备份中的收藏条目格式无效');
        }

        const mergeMode = getMergeImportEnabled();
        if (data.favorites) {
            if (mergeMode) {
                const merged = getFavorites();
                for (const [id, incoming] of Object.entries(data.favorites)) {
                    const existing = merged[id];
                    if (!existing) {
                        merged[id] = { ...incoming };
                    } else {
                        const incomingTime = Number(incoming.updatedAt ?? incoming.addedAt) || 0;
                        const existingTime = Number(existing.updatedAt ?? existing.addedAt) || 0;
                        const preferIncoming = incomingTime > existingTime;
                        const primary = preferIncoming ? incoming : existing;
                        const secondary = preferIncoming ? existing : incoming;
                        merged[id] = {
                            ...secondary,
                            ...primary,
                            replyPreview: primary.replyPreview || secondary.replyPreview || ''
                        };
                    }
                }
                saveFavorites(merged);
            } else {
                saveFavorites(data.favorites);
            }
        }
        if (data.folders) {
            if (mergeMode) {
                const mergedFolders = [...getFolders()];
                data.folders.forEach(folder => {
                    if (folder && !mergedFolders.includes(folder)) mergedFolders.push(folder);
                });
                saveFolders(mergedFolders);
            } else {
                saveFolders(data.folders);
            }
        }
        if (data.theme) {
            saveTheme(data.theme);
            applyTheme(data.theme);
        }
        if (data.displayMode) {
            saveDisplayMode(data.displayMode);
            applyDisplayMode(data.displayMode);
        }
        if (data.contentPreviewMode) saveContentPreviewMode(data.contentPreviewMode);
        if (data.panelPageSize != null) {
            const parsedSize = Number(data.panelPageSize);
            if (PANEL_PAGE_SIZES.includes(parsedSize)) {
                savePanelPageSize(parsedSize);
                panelPageSize = parsedSize;
            }
        }
        if (data.mode) saveMode(data.mode);
        if (data.buttonPosition) saveButtonPosition(data.buttonPosition);

        currentPanelFolder = '全部';
        currentPanelCategory = null;
        currentPanelPage = 1;
        renderPanelSidebar('全部');
        renderPanelContent('全部');
        insertPostFavButtons();
        insertBookmarkFavButtons();
        insertTopicListFavBadges();
    }

    function exportLocalBackup() {
        const data = createBackupData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const date = new Date().toISOString().slice(0, 10);
        link.href = url;
        link.download = `linux-do-favorites-backup-${date}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        showSyncStatus('本地备份已导出', 'success');
    }

    function importLocalBackup() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json,.json';
        input.addEventListener('change', () => {
            const file = input.files && input.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const data = JSON.parse(reader.result);
                    applyBackupData(data);
                    showSyncStatus(`导入成功，备份版本: ${data.schemaVersion || '旧版本'}`, 'success');
                    showToast('JSON 备份导入成功');
                } catch (e) {
                    showSyncStatus(`导入失败: ${e.message}`, 'error');
                }
            };
            reader.onerror = () => showSyncStatus('导入失败: 无法读取文件', 'error');
            reader.readAsText(file, 'utf-8');
        });
        input.click();
    }

    const GIST_DESCRIPTION = 'LinuxDo-Favorites-Sync';
    let gistSyncInFlight = false;

    function setGistSyncBusy(busy) {
        gistSyncInFlight = busy;
        const uploadBtn = document.getElementById('ld-fav-upload-data');
        const downloadBtn = document.getElementById('ld-fav-download-data');
        if (uploadBtn) uploadBtn.disabled = busy;
        if (downloadBtn) downloadBtn.disabled = busy;
    }

    function recordSyncTimestamp() {
        const now = Date.now();
        saveLastSyncAt(now);
        const lastSyncEl = document.getElementById('ld-fav-last-sync');
        if (lastSyncEl) lastSyncEl.textContent = `上次同步：${formatDateTime(now)}`;
    }

    async function findGistByDescription(token) {
        const response = await fetch('https://api.github.com/gists?per_page=100', {
            headers: { 'Authorization': `token ${token}` }
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(`查找同步 Gist 失败: ${error.message || `HTTP ${response.status}`}`);
        }

        const gists = await response.json();
        if (!Array.isArray(gists)) {
            throw new Error('查找同步 Gist 失败: 返回数据格式无效');
        }
        const found = gists.find(g => g.description === GIST_DESCRIPTION);
        return found ? found.id : null;
    }

    async function getOrCreateGistId(token) {
        let gistId = getGistId();
        if (gistId) return gistId;

        gistId = await findGistByDescription(token);
        if (gistId) {
            saveGistId(gistId);
            const gistIdInput = document.getElementById('ld-fav-gist-id');
            if (gistIdInput) gistIdInput.value = gistId;
        }
        return gistId;
    }

    async function uploadToGist(options = {}) {
        const silent = Boolean(options.silent);
        if (gistSyncInFlight) {
            if (!silent) showSyncStatus('正在同步中，请稍候...', 'info');
            return false;
        }
        const token = getGithubToken();
        if (!token) {
            if (!silent) showSyncStatus('请先填写 GitHub Token', 'error');
            return false;
        }

        setGistSyncBusy(true);
        if (!silent) showSyncStatus('上传中...', 'info');

        try {
            const data = createBackupData();

            const gistId = await getOrCreateGistId(token);
            const body = {
                description: GIST_DESCRIPTION,
                public: false,
                files: {
                    'linux-do-favorites.json': {
                        content: JSON.stringify(data, null, 2)
                    }
                }
            };

            const url = gistId
                ? `https://api.github.com/gists/${gistId}`
                : 'https://api.github.com/gists';
            const method = gistId ? 'PATCH' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Authorization': `token ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });

            if (response.ok) {
                const result = await response.json();
                if (!gistId) {
                    saveGistId(result.id);
                    const gistIdInput = document.getElementById('ld-fav-gist-id');
                    if (gistIdInput) gistIdInput.value = result.id;
                }
                recordSyncTimestamp();
                if (options.auto) saveLastAutoSync(Date.now());
                if (silent) {
                    console.log('LinuxDo 收藏夹自动同步成功:', result.id);
                } else {
                    showSyncStatus(`上传成功! Gist ID: ${result.id}`, 'success');
                }
                return true;
            } else {
                const error = await response.json().catch(() => ({}));
                if (!silent) showSyncStatus(`上传失败: ${error.message || `HTTP ${response.status}`}`, 'error');
                return false;
            }
        } catch (e) {
            if (!silent) showSyncStatus(`上传失败: ${e.message}`, 'error');
            return false;
        } finally {
            setGistSyncBusy(false);
        }
    }

    async function downloadFromGist() {
        if (gistSyncInFlight) {
            showSyncStatus('正在同步中，请稍候...', 'info');
            return;
        }
        const token = getGithubToken();

        if (!token) {
            showSyncStatus('请先填写 GitHub Token', 'error');
            return;
        }

        setGistSyncBusy(true);
        showSyncStatus('下载中...', 'info');

        try {
            const gistId = await getOrCreateGistId(token);

            if (!gistId) {
                showSyncStatus('未找到同步数据，请先上传', 'error');
                return;
            }

            const response = await fetch(`https://api.github.com/gists/${gistId}`, {
                headers: { 'Authorization': `token ${token}` }
            });

            if (response.ok) {
                const gist = await response.json();
                const file = gist.files['linux-do-favorites.json'];

                if (file) {
                    let rawContent = file.content;
                    if (file.truncated && file.raw_url) {
                        const rawResponse = await fetch(file.raw_url, {
                            headers: { 'Authorization': `token ${token}` }
                        });
                        if (!rawResponse.ok) {
                            throw new Error(`读取完整 Gist 文件失败 (HTTP ${rawResponse.status})`);
                        }
                        rawContent = await rawResponse.text();
                    }
                    const data = JSON.parse(rawContent);
                    applyBackupData(data);
                    recordSyncTimestamp();

                    const modeLabel = getMergeImportEnabled() ? '已合并同步' : '已覆盖同步';
                    showSyncStatus(`下载成功! 数据${modeLabel}`, 'success');
                    showToast(`Gist 数据${modeLabel}`);
                } else {
                    showSyncStatus('Gist 中未找到数据文件', 'error');
                }
            } else {
                showSyncStatus('下载失败: Gist 不存在或无权访问', 'error');
            }
        } catch (e) {
            showSyncStatus(`下载失败: ${e.message}`, 'error');
        } finally {
            setGistSyncBusy(false);
        }
    }

    async function runAutoSyncIfNeeded() {
        if (!getAutoSyncEnabled()) return;
        if (!getGithubToken()) return;

        const now = Date.now();
        const lastAutoSync = getLastAutoSync();
        if (now - lastAutoSync < AUTO_SYNC_INTERVAL) return;

        const ok = await uploadToGist({ silent: true, auto: true });
        if (ok) {
            showToast('收藏夹已自动同步到 Gist');
        }
    }

    function formatDate(timestamp) {
        if (!timestamp) return '';
        const date = new Date(timestamp);
        if (!Number.isFinite(date.getTime())) return '';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function formatDateTime(timestamp) {
        if (!timestamp) return '';
        const date = new Date(timestamp);
        if (!Number.isFinite(date.getTime())) return '';
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${formatDate(timestamp)} ${hours}:${minutes}`;
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char]));
    }

    function getFavoriteLinkAttribute(value) {
        if (typeof value !== 'string' || !value.trim()) return '';
        try {
            const url = new URL(value, 'https://linux.do/');
            if (url.protocol === 'https:' || url.protocol === 'http:') {
                return `href="${escapeHtml(url.href)}"`;
            }
        } catch {
            // Leave a malformed backup link unclickable.
        }
        return '';
    }

    // 楼层收藏（2 楼起）返回 #楼层 标签，话题级收藏返回空串
    function getItemFloorLabel(item) {
        if (!item || !item.isPost) return '';
        const postNumber = item.postNumber;
        if (postNumber === undefined || postNumber === null || String(postNumber) === '1') return '';
        return `#${postNumber}`;
    }

    // 楼层收藏以该楼层正文为标题（不再显示所在主题帖的标题），正文缺失时回退原标题
    function getPanelItemTitleInfo(item) {
        const floorLabel = getItemFloorLabel(item);
        const content = String((item && item.replyPreview) || '').trim();
        const isContentTitle = Boolean(floorLabel) && Boolean(content);
        return {
            text: isContentTitle ? content : String((item && item.title) || ''),
            floorLabel: floorLabel,
            isContentTitle: isContentTitle
        };
    }

    function getPanelItemTitleInnerHtml(item) {
        const info = getPanelItemTitleInfo(item);
        const text = info.isContentTitle
            ? `<span class="ld-fav-panel-item-title-text">${escapeHtml(info.text)}</span>`
            : escapeHtml(info.text);
        const floor = info.floorLabel ? `<span class="ld-fav-panel-item-floor">${escapeHtml(info.floorLabel)}</span>` : '';
        return text + floor;
    }

    // 正文已成为标题的楼层条目不再重复显示预览行
    function shouldShowPanelItemPreview(item, previewMode) {
        if (!item || !item.replyPreview || getPanelItemTitleInfo(item).isContentTitle) return false;
        if (previewMode === 'none') return false;
        const isReply = item.isPost && item.postNumber !== undefined &&
            item.postNumber !== null && String(item.postNumber) !== '1';
        return previewMode === 'all' || isReply;
    }

    const replyPreviewHydrationInFlight = new Set();
    const replyPreviewHydrationAttempted = new Set();
    const replyPreviewHydrationQueue = [];
    let replyPreviewHydrationActiveWorkers = 0;
    let replyPreviewHydrationNextSlotAt = 0;
    let suppressReplyPreviewHydration = false;

    function updateHydratedPanelItems(ids, favorites) {
        const list = document.getElementById('ld-fav-panel-list');
        if (!list) return;

        const previewMode = getContentPreviewMode();
        const idSet = new Set(ids);
        list.querySelectorAll('.ld-fav-panel-item[data-id]').forEach(itemElement => {
            const id = itemElement.dataset.id;
            if (!idSet.has(id)) return;

            const favorite = favorites[id];
            if (!favorite) return;

            const contentElement = itemElement.querySelector('.ld-fav-panel-item-content');
            const metaElement = itemElement.querySelector('.ld-fav-panel-item-meta');
            if (!contentElement || !metaElement) return;

            const titleInfo = getPanelItemTitleInfo(favorite);
            const titleElement = itemElement.querySelector('.ld-fav-panel-item-title');
            if (titleElement) {
                titleElement.classList.toggle('ld-fav-panel-item-title-content', titleInfo.isContentTitle);
                titleElement.innerHTML = getPanelItemTitleInnerHtml(favorite);
                if (titleInfo.isContentTitle) {
                    titleElement.title = titleInfo.text;
                } else {
                    titleElement.removeAttribute('title');
                }
            }
            const checkboxElement = itemElement.querySelector('.ld-fav-panel-item-checkbox');
            if (checkboxElement) checkboxElement.setAttribute('aria-label', `选择 ${titleInfo.text}`);

            const shouldShowPreview = shouldShowPanelItemPreview(favorite, previewMode);
            let previewElement = itemElement.querySelector('.ld-fav-panel-item-preview');
            if (shouldShowPreview) {
                if (!previewElement) {
                    previewElement = document.createElement('div');
                    previewElement.className = 'ld-fav-panel-item-preview';
                    contentElement.insertBefore(previewElement, metaElement);
                }
                previewElement.textContent = favorite.replyPreview;
                previewElement.title = favorite.replyPreview;
            } else if (previewElement) {
                previewElement.remove();
            }

            let statusElement = itemElement.querySelector('.ld-fav-panel-item-status');
            if (favorite.contentStatus === 'deleted') {
                if (!statusElement) {
                    statusElement = document.createElement('span');
                    statusElement.className = 'ld-fav-panel-item-status';
                    metaElement.prepend(statusElement);
                }
                statusElement.textContent = '内容已删除';
            } else if (statusElement) {
                statusElement.remove();
            }
        });
    }

    async function fetchFavoriteReplyPreviewUpdate(item) {
        try {
            let response;
            let cooked = '';
            if (item.postId) {
                const postUrl = new URL(`/posts/${encodeURIComponent(item.postId)}.json`, window.location.origin);
                response = await fetch(postUrl, { credentials: 'include' });
                if (response.status === 404 || response.status === 410) {
                    return { id: item.id, status: 'deleted', checkedAt: Date.now() };
                }
                if (!response.ok) {
                    if (response.status === 429 || response.status >= 500) {
                        replyPreviewHydrationAttempted.delete(item.id);
                    }
                    return null;
                }
                const post = await response.json();
                cooked = post.cooked || '';
            } else {
                const topicUrl = new URL(item.url, window.location.origin);
                topicUrl.hash = '';
                topicUrl.search = '';
                topicUrl.pathname = `${topicUrl.pathname.replace(/\/$/, '')}.json`;
                response = await fetch(topicUrl, { credentials: 'include' });
                if (response.status === 404 || response.status === 410) {
                    return { id: item.id, status: 'deleted', checkedAt: Date.now() };
                }
                if (!response.ok) {
                    if (response.status === 429 || response.status >= 500) {
                        replyPreviewHydrationAttempted.delete(item.id);
                    }
                    return null;
                }
                const topic = await response.json();
                const posts = topic.post_stream?.posts || [];
                const targetPost = item.postNumber != null
                    ? posts.find(p => String(p.post_number) === String(item.postNumber)) || posts[0]
                    : posts[0];
                cooked = targetPost?.cooked || '';
            }
            const doc = new DOMParser().parseFromString(cooked, 'text/html');
            const preview = doc.body.textContent.replace(/\s+/g, ' ').trim().substring(0, 160);
            return { id: item.id, preview, status: 'active', checkedAt: Date.now() };
        } catch (error) {
            replyPreviewHydrationAttempted.delete(item.id);
            return null;
        } finally {
            replyPreviewHydrationInFlight.delete(item.id);
        }
    }

    function applyHydratedFavoriteUpdate(update) {
        if (!update) return;
        const favorites = getFavorites();
        const favorite = favorites[update.id];
        if (!favorite) return;
        if (update.preview && !favorite.replyPreview) favorite.replyPreview = update.preview;
        favorite.contentStatus = update.status;
        favorite.contentStatusCheckedAt = update.checkedAt;
        saveFavorites(favorites);
        if (document.getElementById('ld-fav-panel')?.classList.contains('show')) {
            updateHydratedPanelItems([update.id], favorites);
            const deletedCountEl = document.querySelector('.ld-fav-panel-deleted-filter .ld-fav-panel-folder-count');
            if (deletedCountEl) {
                const deletedCount = Object.values(favorites).filter(f => f.contentStatus === 'deleted').length;
                deletedCountEl.textContent = String(deletedCount);
            }
        }
    }

    async function waitForHydrationSlot() {
        const now = Date.now();
        const scheduledAt = Math.max(now, replyPreviewHydrationNextSlotAt);
        replyPreviewHydrationNextSlotAt = scheduledAt + CONTENT_STATUS_CHECK_DELAY_MS;
        const waitMs = scheduledAt - now;
        if (waitMs > 0) {
            await new Promise(resolve => setTimeout(resolve, waitMs));
        }
    }

    function drainReplyPreviewHydrationQueue() {
        while (replyPreviewHydrationActiveWorkers < CONTENT_STATUS_CHECK_CONCURRENCY && replyPreviewHydrationQueue.length > 0) {
            replyPreviewHydrationActiveWorkers++;
            (async () => {
                try {
                    while (replyPreviewHydrationQueue.length > 0) {
                        const item = replyPreviewHydrationQueue.shift();
                        if (!item) continue;
                        await waitForHydrationSlot();
                        const result = await fetchFavoriteReplyPreviewUpdate(item);
                        if (result) applyHydratedFavoriteUpdate(result);
                    }
                } finally {
                    replyPreviewHydrationActiveWorkers--;
                    if (replyPreviewHydrationQueue.length > 0) drainReplyPreviewHydrationQueue();
                }
            })();
        }
    }

    function hydrateFavoriteReplyPreviews(items) {
        const previewMode = getContentPreviewMode();
        const now = Date.now();
        const candidates = items.filter(item => {
            const isReply = item.isPost && item.postNumber !== undefined &&
                item.postNumber !== null && String(item.postNumber) !== '1';
            const hasContentSource = item.postId || item.url;
            // 楼层收藏以该楼层正文为标题，正文缺失时无论预览设置如何都要补抓
            const needsPreview = !item.replyPreview && (Boolean(getItemFloorLabel(item)) ||
                (previewMode !== 'none' && (previewMode === 'all' || isReply)));
            const needsStatusCheck = !item.contentStatusCheckedAt ||
                now - item.contentStatusCheckedAt >= CONTENT_STATUS_CHECK_INTERVAL;
            return hasContentSource && (needsPreview || needsStatusCheck) &&
                !replyPreviewHydrationInFlight.has(item.id) &&
                !replyPreviewHydrationAttempted.has(item.id);
        }).slice(0, CONTENT_STATUS_CHECK_BATCH_SIZE);
        if (candidates.length === 0) return;

        candidates.forEach(item => {
            replyPreviewHydrationInFlight.add(item.id);
            replyPreviewHydrationAttempted.add(item.id);
            replyPreviewHydrationQueue.push(item);
        });
        drainReplyPreviewHydrationQueue();
    }

    function clearPanelSelection() {
        panelSelectedFavoriteIds.clear();
        panelBulkMoveMenuOpen = false;
    }

    function updatePanelSelectionUi() {
        const toolbar = document.getElementById('ld-fav-panel-bulk-toolbar');
        const list = document.getElementById('ld-fav-panel-list');
        if (!toolbar || !list) return;

        const selectedCount = panelSelectedFavoriteIds.size;
        const allPageSelected = currentPanelPageItemIds.length > 0 && currentPanelPageItemIds.every(id => panelSelectedFavoriteIds.has(id));
        const folders = getFolders();
        toolbar.innerHTML = `
            <span class="ld-fav-panel-bulk-count">已选择 <strong>${selectedCount}</strong> 条</span>
            <div class="ld-fav-panel-bulk-actions">
                <button class="ld-fav-panel-bulk-btn" type="button" data-bulk-action="select-page" ${currentPanelPageItemIds.length === 0 ? 'disabled' : ''}>${allPageSelected ? '取消全选本页' : '全选本页'}</button>
                <div class="ld-fav-panel-bulk-move${panelBulkMoveMenuOpen ? ' open' : ''}">
                    <button class="ld-fav-panel-bulk-btn" type="button" data-bulk-action="toggle-move" aria-haspopup="menu" aria-expanded="${panelBulkMoveMenuOpen}" ${selectedCount === 0 ? 'disabled' : ''}>移动到</button>
                    <div class="ld-fav-panel-bulk-menu" role="menu">
                    ${folders.map((folder, index) => `<button class="ld-fav-panel-bulk-folder" type="button" role="menuitem" data-bulk-folder-index="${index}">${escapeHtml(folder)}</button>`).join('')}
                    </div>
                </div>
                <button class="ld-fav-panel-bulk-btn danger" type="button" data-bulk-action="delete" ${selectedCount === 0 ? 'disabled' : ''}>删除</button>
            </div>`;

        list.querySelectorAll('.ld-fav-panel-item').forEach(item => {
            const selected = panelSelectedFavoriteIds.has(item.dataset.id);
            item.classList.toggle('selected', selected);
            item.setAttribute('aria-selected', String(selected));
            const checkbox = item.querySelector('.ld-fav-panel-item-checkbox');
            if (checkbox) checkbox.checked = selected;
        });
    }

    function moveSelectedPanelFavorites(folder) {
        const favorites = getFavorites();
        const now = Date.now();
        let moved = 0;
        panelSelectedFavoriteIds.forEach(id => {
            if (!favorites[id]) return;
            favorites[id].folder = folder;
            favorites[id].updatedAt = now;
            moved++;
        });
        if (moved === 0) return;

        saveFavorites(favorites);
        clearPanelSelection();
        renderPanelSidebar(currentPanelFolder || '全部');
        renderPanelContent(currentPanelFolder || '全部');
        insertPostFavButtons();
        insertBookmarkFavButtons();
        showToast(`已将 ${moved} 条收藏移动到「${folder}」`);
    }

    function deleteSelectedPanelFavorites(referenceElement) {
        const selectedIds = [...panelSelectedFavoriteIds];
        if (selectedIds.length === 0) return;

        showConfirmDialog(`确定删除选中的 ${selectedIds.length} 条收藏吗？`, () => {
            const favorites = getFavorites();
            let deleted = 0;
            selectedIds.forEach(id => {
                if (!favorites[id]) return;
                delete favorites[id];
                deleted++;
            });
            saveFavorites(favorites);
            clearPanelSelection();
            renderPanelSidebar(currentPanelFolder || '全部');
            suppressReplyPreviewHydration = true;
            animatePanelListUpdate(() => {
                renderPanelContent(currentPanelFolder || '全部');
            });
            suppressReplyPreviewHydration = false;
            insertPostFavButtons();
            insertBookmarkFavButtons();
            showToast(`已删除 ${deleted} 条收藏`);
        }, referenceElement);
    }

    function renderPanelContent(folder, searchQuery) {
        const content = document.getElementById('ld-fav-panel-content');
        const searchInput = document.getElementById('ld-fav-search-input');
        const currentQuery = searchQuery !== undefined ? searchQuery : (searchInput ? searchInput.value : '');
        const contentPreviewMode = getContentPreviewMode();

        const favorites = getFavoritesSnapshot();
        let items = Object.values(favorites);

        if (folder === DELETED_VIEW_KEY) {
            items = items.filter(f => f.contentStatus === 'deleted');
        } else if (folder !== '全部') {
            items = items.filter(f => f.folder === folder);
        }

        normalizePanelCategory(folder, favorites);
        if (currentPanelCategory) {
            items = items.filter(item => getItemCategoryName(item) === currentPanelCategory);
        }

        if (currentQuery) {
            const query = currentQuery.toLowerCase();
            items = items.filter(item =>
                (item.title && item.title.toLowerCase().includes(query)) ||
                (item.replyPreview && item.replyPreview.toLowerCase().includes(query)) ||
                (item.category && item.category.toLowerCase().includes(query)) ||
                (item.tags && item.tags.some(tag => tag.toLowerCase().includes(query)))
            );
        }

        // 默认收藏夹里同一分类的帖子聚在一起（分类按站内顺序），选中单个分类或其它视图按所选时间顺序排列
        const groupByCategory = folder === defaultFolders[0] && !currentPanelCategory;
        items.sort(groupByCategory ? comparePanelItems : compareByAddedAt);

        const sortLabel = panelSortOrder === 'asc' ? '最早优先 ↑' : '最新优先 ↓';
        if (!searchInput) {
            let html = `
                <div class="ld-fav-panel-search">
                    <input type="text" id="ld-fav-search-input" placeholder="搜索收藏..." value="${escapeHtml(currentQuery || '')}">
                    <button type="button" class="ld-fav-panel-sort-btn" id="ld-fav-panel-sort-btn" title="切换收藏时间排序">${sortLabel}</button>
                </div>
                <div id="ld-fav-panel-bulk-toolbar" class="ld-fav-panel-bulk-toolbar"></div>
                <div id="ld-fav-panel-list"></div>
                <div id="ld-fav-panel-pagination"></div>
            `;
            content.innerHTML = html;
            bindSearchEvent();
            document.getElementById('ld-fav-search-input').focus();
        } else {
            const sortBtn = document.getElementById('ld-fav-panel-sort-btn');
            if (sortBtn) sortBtn.textContent = sortLabel;
        }

        const listContainer = document.getElementById('ld-fav-panel-list');
        listContainer.classList.toggle('ld-fav-panel-list-no-enter', suppressPanelItemEnterAnimation);

        if (items.length === 0) {
            currentPanelPageItemIds = [];
            const emptyText = folder === DELETED_VIEW_KEY
                ? (currentQuery ? '没有找到匹配的已删除收藏' : '暂无已检测到的已删除收藏')
                : (currentQuery ? '没有找到匹配的收藏' : '暂无收藏');
            listContainer.innerHTML = `<div class="ld-fav-panel-empty">${emptyText}</div>`;
            document.getElementById('ld-fav-panel-pagination').innerHTML = '';
            updatePanelSelectionUi();
            return;
        }

        const totalPages = Math.max(1, Math.ceil(items.length / panelPageSize));
        currentPanelPage = Math.min(currentPanelPage, totalPages);
        const startIndex = (currentPanelPage - 1) * panelPageSize;
        const displayed = items.slice(startIndex, startIndex + panelPageSize);
        currentPanelPageItemIds = displayed.map(item => item.id);

        const categoryCounts = new Map();
        if (groupByCategory) {
            items.forEach(item => {
                const name = getItemCategoryName(item);
                categoryCounts.set(name, (categoryCounts.get(name) || 0) + 1);
            });
        }

        const fragments = [];
        let previousCategoryName = null;
        for (let i = 0; i < displayed.length; i++) {
            const item = displayed[i];
            const selected = panelSelectedFavoriteIds.has(item.id);
            const titleInfo = getPanelItemTitleInfo(item);
            const shouldShowPreview = shouldShowPanelItemPreview(item, contentPreviewMode);
            const replyPreview = shouldShowPreview ? `<div class="ld-fav-panel-item-preview" title="${escapeHtml(item.replyPreview)}">${escapeHtml(item.replyPreview)}</div>` : '';
            const statusBadge = item.contentStatus === 'deleted' ? '<span class="ld-fav-panel-item-status">内容已删除</span>' : '';
            if (groupByCategory) {
                const categoryName = getItemCategoryName(item);
                // 每页首条也重报一次分组，跨页的分组不会失去标题
                if (i === 0 || categoryName !== previousCategoryName) {
                    fragments.push(`<div class="ld-fav-panel-group"><span class="ld-fav-panel-group-name">${escapeHtml(categoryName)}</span><span class="ld-fav-panel-group-count">${categoryCounts.get(categoryName) || 0}</span></div>`);
                }
                previousCategoryName = categoryName;
            }
            const postIdAttribute = item.isPost && /^\d+$/.test(String(item.postId))
                ? `data-post-id="${item.postId}"`
                : '';
            fragments.push(`<div class="ld-fav-panel-item${selected ? ' selected' : ''}" aria-selected="${selected}" draggable="true" data-id="${escapeHtml(item.id)}"><input class="ld-fav-panel-item-checkbox" type="checkbox" aria-label="选择 ${escapeHtml(titleInfo.text)}" ${selected ? 'checked' : ''}><div class="ld-fav-panel-item-content"><a ${getFavoriteLinkAttribute(item.url)} class="ld-fav-panel-item-title${titleInfo.isContentTitle ? ' ld-fav-panel-item-title-content' : ''}" ${postIdAttribute}${titleInfo.isContentTitle ? ` title="${escapeHtml(titleInfo.text)}"` : ''}>${getPanelItemTitleInnerHtml(item)}</a>${replyPreview}<div class="ld-fav-panel-item-meta">${statusBadge}<span class="ld-fav-panel-item-folder">${escapeHtml(item.folder || '默认收藏')}</span><span class="ld-fav-panel-item-category">${escapeHtml(item.category || '未分类')}</span></div></div><span class="ld-fav-panel-item-date">${formatDate(item.addedAt)}</span></div>`);
        }
        const pageNumbers = [];
        for (let page = 1; page <= totalPages; page++) {
            if (page === 1 || page === totalPages || Math.abs(page - currentPanelPage) <= 1) {
                pageNumbers.push(page);
            }
        }
        const pageButtons = [];
        pageNumbers.forEach((page, index) => {
            if (index > 0 && page - pageNumbers[index - 1] > 1) {
                pageButtons.push('<span class="ld-fav-panel-page-ellipsis">&hellip;</span>');
            }
            pageButtons.push(`<button class="ld-fav-panel-page-btn${page === currentPanelPage ? ' active' : ''}" data-page="${page}" ${page === currentPanelPage ? 'aria-current="page"' : ''}>${page}</button>`);
        });
        const endIndex = Math.min(startIndex + panelPageSize, items.length);
        const pagination = `
            <div class="ld-fav-panel-pagination">
                <span>第 ${startIndex + 1}-${endIndex} 条，共 ${items.length} 条收藏</span>
                <div class="ld-fav-panel-pagination-controls">
                    <div class="ld-fav-panel-page-size">
                        <span>每页</span>
                        <div class="ld-fav-panel-page-size-picker">
                            <button class="ld-fav-panel-page-size-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">${panelPageSize} 条</button>
                            <div class="ld-fav-panel-page-size-menu" role="listbox" aria-label="每页显示数量">
                            ${PANEL_PAGE_SIZES.map(size => `<button class="ld-fav-panel-page-size-option${size === panelPageSize ? ' active' : ''}" type="button" role="option" aria-selected="${size === panelPageSize}" data-page-size="${size}">${size} 条</button>`).join('')}
                            </div>
                        </div>
                    </div>
                    ${totalPages > 1 ? `<div class="ld-fav-panel-page-buttons">
                        <button class="ld-fav-panel-page-btn" data-page="${currentPanelPage - 1}" title="上一页" aria-label="上一页" ${currentPanelPage === 1 ? 'disabled' : ''}>&lsaquo;</button>
                        ${pageButtons.join('')}
                        <button class="ld-fav-panel-page-btn" data-page="${currentPanelPage + 1}" title="下一页" aria-label="下一页" ${currentPanelPage === totalPages ? 'disabled' : ''}>&rsaquo;</button>
                    </div>` : ''}
                </div>
            </div>`;
        listContainer.innerHTML = fragments.join('');
        document.getElementById('ld-fav-panel-pagination').innerHTML = pagination;
        updatePanelSelectionUi();
        if (!suppressReplyPreviewHydration) hydrateFavoriteReplyPreviews(displayed);

        if (!content._delegated) {
            content._delegated = true;
            let draggedItem = null;

            content.addEventListener('dragstart', (e) => {
                const item = e.target.closest('.ld-fav-panel-item');
                if (!item) return;
                draggedItem = item;
                item.classList.add('dragging');
                e.dataTransfer.setData('text/plain', item.dataset.id);
                e.dataTransfer.effectAllowed = 'move';
            });

            content.addEventListener('dragend', (e) => {
                const item = e.target.closest('.ld-fav-panel-item');
                if (item) item.classList.remove('dragging');
                draggedItem = null;
            });

            content.addEventListener('click', (e) => {
                const sortBtn = e.target.closest('#ld-fav-panel-sort-btn');
                if (sortBtn) {
                    panelSortOrder = panelSortOrder === 'desc' ? 'asc' : 'desc';
                    savePanelSortOrder(panelSortOrder);
                    currentPanelPage = 1;
                    renderPanelContent(currentPanelFolder || '全部');
                    return;
                }

                const bulkFolder = e.target.closest('.ld-fav-panel-bulk-folder[data-bulk-folder-index]');
                if (bulkFolder) {
                    const folder = getFolders()[Number(bulkFolder.dataset.bulkFolderIndex)];
                    panelBulkMoveMenuOpen = false;
                    if (folder) moveSelectedPanelFavorites(folder);
                    return;
                }

                const bulkAction = e.target.closest('.ld-fav-panel-bulk-btn[data-bulk-action]');
                if (bulkAction && !bulkAction.disabled) {
                    const action = bulkAction.dataset.bulkAction;
                    if (action === 'select-page') {
                        const allSelected = currentPanelPageItemIds.length > 0 && currentPanelPageItemIds.every(id => panelSelectedFavoriteIds.has(id));
                        currentPanelPageItemIds.forEach(id => allSelected ? panelSelectedFavoriteIds.delete(id) : panelSelectedFavoriteIds.add(id));
                        updatePanelSelectionUi();
                    } else if (action === 'toggle-move') {
                        panelBulkMoveMenuOpen = !panelBulkMoveMenuOpen;
                        updatePanelSelectionUi();
                    } else if (action === 'delete') {
                        deleteSelectedPanelFavorites(bulkAction);
                    }
                    return;
                }

                const sizeOption = e.target.closest('.ld-fav-panel-page-size-option[data-page-size]');
                if (sizeOption) {
                    panelPageSize = Number(sizeOption.dataset.pageSize);
                    savePanelPageSize(panelPageSize);
                    currentPanelPage = 1;
                    renderPanelContent(currentPanelFolder || '全部');
                    content.scrollTop = 0;
                    return;
                }

                const sizeTrigger = e.target.closest('.ld-fav-panel-page-size-trigger');
                if (sizeTrigger) {
                    const picker = sizeTrigger.closest('.ld-fav-panel-page-size-picker');
                    const isOpen = picker.classList.toggle('open');
                    sizeTrigger.setAttribute('aria-expanded', String(isOpen));
                    return;
                }

                const openBulkMove = content.querySelector('.ld-fav-panel-bulk-move.open');
                if (openBulkMove && !e.target.closest('.ld-fav-panel-bulk-move')) {
                    panelBulkMoveMenuOpen = false;
                    updatePanelSelectionUi();
                    return;
                }

                const openPicker = content.querySelector('.ld-fav-panel-page-size-picker.open');
                if (openPicker && !e.target.closest('.ld-fav-panel-page-size-picker')) {
                    openPicker.classList.remove('open');
                    openPicker.querySelector('.ld-fav-panel-page-size-trigger').setAttribute('aria-expanded', 'false');
                }

                const pageBtn = e.target.closest('.ld-fav-panel-page-btn[data-page]');
                if (pageBtn && !pageBtn.disabled) {
                    currentPanelPage = Number(pageBtn.dataset.page);
                    renderPanelContent(currentPanelFolder || '全部');
                    content.scrollTop = 0;
                    return;
                }

                const panelItem = e.target.closest('.ld-fav-panel-item[data-id]');
                const checkbox = e.target.closest('.ld-fav-panel-item-checkbox');
                if (panelItem && checkbox) {
                    const id = panelItem.dataset.id;
                    if (checkbox.checked) {
                        panelSelectedFavoriteIds.add(id);
                    } else {
                        panelSelectedFavoriteIds.delete(id);
                    }
                    updatePanelSelectionUi();
                    return;
                }

                if (panelItem && !e.target.closest('a, button')) {
                    e.preventDefault();
                    const id = panelItem.dataset.id;
                    if (panelSelectedFavoriteIds.has(id)) {
                        panelSelectedFavoriteIds.delete(id);
                    } else {
                        panelSelectedFavoriteIds.add(id);
                    }
                    updatePanelSelectionUi();
                    return;
                }

                const link = e.target.closest('.ld-fav-panel-item-title');
                if (link) {
                    const postId = link.getAttribute('data-post-id');
                    if (postId && link.hasAttribute('href')) {
                        e.preventDefault();
                        hideFavoritesPanel();
                        const postElement = document.querySelector(`article[data-post-id="${postId}"]`);
                        if (postElement) {
                            postElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            postElement.style.transition = 'background-color 0.3s';
                            postElement.style.backgroundColor = 'var(--ld-theme-bg-light, rgba(229, 87, 60, 0.1))';
                            setTimeout(() => {
                                postElement.style.backgroundColor = '';
                            }, 2000);
                        } else {
                            window.location.href = link.href;
                        }
                    }
                }
            });

            content.addEventListener('keydown', (e) => {
                if (e.key !== 'Escape') return;
                if (panelBulkMoveMenuOpen) {
                    e.preventDefault();
                    panelBulkMoveMenuOpen = false;
                    updatePanelSelectionUi();
                    return;
                }
                const picker = content.querySelector('.ld-fav-panel-page-size-picker.open');
                if (!picker) return;
                e.preventDefault();
                picker.classList.remove('open');
                const trigger = picker.querySelector('.ld-fav-panel-page-size-trigger');
                trigger.setAttribute('aria-expanded', 'false');
                trigger.focus();
            });
        }
    }

    function bindSearchEvent() {
        const searchInput = document.getElementById('ld-fav-search-input');
        if (!searchInput) return;

        let searchTimer = null;
        searchInput.addEventListener('input', () => {
            if (searchTimer) clearTimeout(searchTimer);
            searchTimer = setTimeout(() => {
                clearPanelSelection();
                currentPanelPage = 1;
                renderPanelContent(currentPanelFolder || '全部');
            }, 150);
        });
    }

    function showFavoritesPanel() {
        const panel = document.getElementById('ld-fav-panel');
        if (!panel) return;
        const content = document.getElementById('ld-fav-panel-content');
        content.innerHTML = '';
        currentPanelFolder = '全部';
        currentPanelCategory = null;
        clearPanelSelection();
        currentPanelPage = 1;
        renderPanelSidebar('全部');
        renderPanelContent('全部', '');
        panel.classList.add('show');
    }

    function hideFavoritesPanel() {
        const panel = document.getElementById('ld-fav-panel');
        if (panel) panel.classList.remove('show');
    }

    function animatePanelListUpdate(updateFn) {
        const before = capturePanelListTransition();
        updateFn();
        finishPanelListTransition(before);
    }

    function capturePanelListTransition() {
        const list = document.getElementById('ld-fav-panel-list');
        const before = new Map();
        if (list) {
            list.querySelectorAll('.ld-fav-panel-item').forEach(item => {
                before.set(item.dataset.id, item.getBoundingClientRect());
            });
        }

        suppressPanelItemEnterAnimation = true;
        return before;
    }

    function finishPanelListTransition(before) {
        const nextList = document.getElementById('ld-fav-panel-list');
        if (!nextList || before.size === 0) {
            suppressPanelItemEnterAnimation = false;
            return;
        }

        nextList.classList.add('ld-fav-panel-list-no-enter');
        const movingItems = [];
        nextList.querySelectorAll('.ld-fav-panel-item').forEach(item => {
            const oldRect = before.get(item.dataset.id);
            if (!oldRect) return;

            const newRect = item.getBoundingClientRect();
            const deltaY = oldRect.top - newRect.top;
            if (!deltaY) return;

            item.classList.add('ld-fav-panel-item-moving');
            item.style.transform = `translateY(${deltaY}px)`;
            movingItems.push(item);
        });

        requestAnimationFrame(() => {
            movingItems.forEach(item => {
                item.style.transform = '';
            });
        });

        setTimeout(() => {
            movingItems.forEach(item => {
                item.classList.remove('ld-fav-panel-item-moving');
                item.style.transform = '';
            });
            suppressPanelItemEnterAnimation = false;
        }, 260);
    }

    function insertSidebarButton() {
        const existingBtn = document.getElementById('ld-fav-sidebar-btn');
        if (existingBtn) return;

        const sidebarList = document.querySelector('#sidebar-section-content-community');
        if (!sidebarList) return;

        const li = document.createElement('li');
        li.className = 'sidebar-section-link-wrapper ld-fav-sidebar-item';
        li.setAttribute('data-list-item-name', 'favorites');
        li.innerHTML = `
            <a id="ld-fav-sidebar-btn" class="sidebar-section-link sidebar-row" title="我的收藏" data-link-name="favorites" href="javascript:void(0)">
                <span class="sidebar-section-link-prefix icon">
                    <svg class="fa d-icon d-icon-star svg-icon fa-width-auto prefix-icon svg-string" width="1em" height="1em" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><use href="#star"></use></svg>
                </span>
                <span class="sidebar-section-link-content-text">
                    收藏
                </span>
            </a>
        `;

        const moreBtn = sidebarList.querySelector('.sidebar-more-section-trigger');
        if (moreBtn) {
            sidebarList.insertBefore(li, moreBtn.parentElement);
        } else {
            sidebarList.appendChild(li);
        }

        li.querySelector('a').addEventListener('click', (e) => {
            e.preventDefault();
            showFavoritesPanel();
        });
    }

    function insertPostFavButtons() {
        const posts = document.querySelectorAll('article[data-post-id], .topic-post[data-post-id]');
        const pos = getButtonPosition();
        let favorites = getFavoritesSnapshot();
        const topicId = getTopicId();
        let previewChanged = false;

        posts.forEach(post => {
            const postId = post.getAttribute('data-post-id');
            if (!postId) return;
            const favorite = getFavoriteForPost(favorites, topicId, postId, post);
            if (favorite && !favorite.replyPreview) {
                if (!previewChanged) favorites = getFavorites();
                const mutableFav = getFavoriteForPost(favorites, topicId, postId, post);
                if (updateStoredFavoritePreviewFromPost(post, mutableFav)) previewChanged = true;
            }

            const existingBtn = post.querySelector('.ld-fav-post-btn');
            if (existingBtn) {
                if (existingBtn.dataset.pos !== pos) {
                    if (existingBtn.nextElementSibling?.classList?.contains('ld-fav-post-folder-tag')) {
                        existingBtn.nextElementSibling.remove();
                    }
                    existingBtn.remove();
                } else {
                    updatePostBtnState(existingBtn, postId, post, favorites);
                    return;
                }
            }

            const btn = document.createElement('button');
            btn.className = 'btn no-text btn-icon btn-flat ld-fav-post-btn';
            btn.setAttribute('data-post-id', postId);
            btn.type = 'button';

            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                if (hoverTimer) {
                    clearTimeout(hoverTimer);
                    hoverTimer = null;
                }
                clearAddDialogCloseTimer();

                const topicId = getTopicId();
                const favorites = getFavorites();
                const existingFav = getFavoriteForPost(favorites, topicId, postId, post);

                if (existingFav) {
                    delete favorites[existingFav.id];
                    saveFavorites(favorites);
                    updatePostBtnState(btn, postId, post, favorites);
                    insertTopicHeaderFavBadge(favorites);
                    insertTopicListFavBadges();
                    hideAddDialog(true);
                } else {
                    const postInfo = getPostInfo(post);
                    if (postInfo) {
                        showAddDialog(postInfo, btn);
                    }
                }
            });

            let hoverTimer = null;

            btn.addEventListener('mouseenter', () => {
                clearAddDialogCloseTimer();
                const topicId = getTopicId();
                const favorites = getFavorites();
                const existingFav = getFavoriteForPost(favorites, topicId, postId, post);
                if (!existingFav) return;

                hoverTimer = setTimeout(() => {
                    hoverTimer = null;
                    showChangeFolderDialog(existingFav, btn);
                }, FAVORITE_HOVER_DELAY);
            });

            btn.addEventListener('mouseleave', () => {
                if (hoverTimer) {
                    clearTimeout(hoverTimer);
                    hoverTimer = null;
                }

            });

            btn.dataset.pos = pos;
            if (pos === 'like-left') {
                const likeBtn = post.querySelector('.discourse-reactions-reaction-button, .btn-toggle-reaction-like');
                if (likeBtn) {
                    likeBtn.parentNode.insertBefore(btn, likeBtn);
                } else {
                    post.querySelector('.post-controls .actions')?.prepend(btn);
                }
            } else {
                const replyBtn = post.querySelector('.post-action-menu__reply');
                if (replyBtn) {
                    replyBtn.parentNode.insertBefore(btn, replyBtn.nextSibling);
                } else {
                    post.querySelector('.post-controls .actions')?.appendChild(btn);
                }
            }
            updatePostBtnState(btn, postId, post, favorites);
        });
        if (previewChanged) saveFavorites(favorites);
        insertTopicHeaderFavBadge(favorites);
    }

    function findBookmarkRowFavorite(favorites, topicInfo) {
        if (!favorites || !topicInfo) return null;
        const topicId = String(topicInfo.topicId || '');
        if (!topicId) return null;

        const postId = topicInfo.postId ? String(topicInfo.postId) : '';
        const postNumber = topicInfo.postNumber ? String(topicInfo.postNumber) : '';
        const isReply = Boolean(postNumber) && postNumber !== '1';

        if (postId) {
            const byComposite = favorites[`${topicId}_${postId}`];
            if (byComposite) return byComposite;
            const byPostId = Object.values(favorites).find(f =>
                getStoredFavoriteTopicId(f) === topicId && String(f.postId || '') === postId
            );
            if (byPostId) return byPostId;
        }

        if (isReply) {
            return Object.values(favorites).find(f =>
                getStoredFavoriteTopicId(f) === topicId && String(f.postNumber || '') === postNumber
            ) || null;
        }

        // 话题级或 1 楼书签仅匹配整帖/1 楼收藏，不误匹配其它楼层
        return favorites[`${topicId}_${topicId}`] ||
            favorites[topicId] ||
            Object.values(favorites).find(f =>
                getStoredFavoriteTopicId(f) === topicId &&
                (!f.isPost || !f.postNumber || String(f.postNumber) === '1')
            ) || null;
    }

    function updateBookmarkBtnState(btn, topicInfo, favorites = getFavoritesSnapshot()) {
        const hasFav = Boolean(findBookmarkRowFavorite(favorites, topicInfo));
        const icon = hasFav ? '★' : '☆';
        const isReply = Boolean(topicInfo?.postNumber) && String(topicInfo.postNumber) !== '1';
        const title = hasFav
            ? '取消收藏'
            : (isReply ? `收藏 #${topicInfo.postNumber} 楼` : '收藏此话题');
        btn.classList.toggle('favorited', hasFav);
        if (btn.textContent !== icon) btn.textContent = icon;
        if (btn.title !== title) btn.title = title;
    }

    function isBookmarkPage() {
        return window.location.pathname.includes('/activity/bookmarks');
    }

    function getBookmarkRows() {
        return Array.from(document.querySelectorAll('tr.bookmark-list-item'));
    }

    function normalizeBookmarkTopicUrl(href, topicId) {
        if (!href) return '';

        let pathname = href.split(/[?#]/)[0];
        try {
            pathname = new URL(href, window.location.origin).pathname;
        } catch (e) {
            // Keep the original relative path if URL parsing fails.
        }

        const routeParts = getStoredTopicRouteParts(pathname, String(topicId));
        return routeParts ? `/t/${routeParts.topicSegments.join('/')}` : pathname;
    }

    const BOOKMARK_LIST_MAX_PAGES = 500;

    function getBookmarkUsername() {
        const match = window.location.pathname.match(/^\/u\/([^/]+)\/activity\/bookmarks/);
        return match ? match[1] : null;
    }

    function getBookmarkSearchTerm() {
        const input = document.getElementById('bookmark-search');
        return input && typeof input.value === 'string' ? input.value.trim() : '';
    }

    function getBookmarkListUrl() {
        const username = getBookmarkUsername();
        if (!username) return null;

        const params = new URLSearchParams();
        const query = getBookmarkSearchTerm();
        if (query) params.set('q', query);
        const search = params.toString();
        return `/u/${encodeURIComponent(username)}/bookmarks.json${search ? `?${search}` : ''}`;
    }

    async function fetchAllBookmarks(onProgress) {
        let url = getBookmarkListUrl();
        if (!url) return null;

        const records = [];
        const visited = new Set();
        while (url && !visited.has(url) && visited.size < BOOKMARK_LIST_MAX_PAGES) {
            visited.add(url);
            const response = await fetch(url, { headers: { Accept: 'application/json' }, credentials: 'same-origin' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            const payload = data?.user_bookmark_list;
            if (!Array.isArray(payload?.bookmarks)) throw new Error('Invalid bookmarks response');
            records.push(...payload.bookmarks);
            if (onProgress) onProgress(records.length);
            url = payload.more_bookmarks_url || null;
        }
        return { records, complete: !url };
    }

    let siteCategoryNamesPromise = null;
    let siteCategoryOrder = [];

    function getSiteCategoryNames() {
        if (!siteCategoryNamesPromise) {
            siteCategoryNamesPromise = fetch('/site.json', { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
                .then(response => {
                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    return response.json();
                })
                .then(data => {
                    const names = new Map();
                    const flat = [];
                    const collect = categories => (categories || []).forEach(category => {
                        if (!category || category.id === undefined) return;
                        names.set(String(category.id), category.name || '');
                        flat.push(category);
                        collect(category.subcategory_list);
                    });
                    collect(data?.categories);
                    siteCategoryOrder = flat
                        .slice()
                        .sort((a, b) => (Number(a.position) || 0) - (Number(b.position) || 0))
                        .map(category => String(category.name || '').trim())
                        .filter(Boolean);
                    return names;
                })
                .catch(() => {
                    siteCategoryNamesPromise = null;
                    return new Map();
                });
        }
        return siteCategoryNamesPromise;
    }

    function getBookmarkExcerpt(excerpt) {
        return String(excerpt || '')
            .replace(/<[^>]*>/g, ' ')
            .replace(/&[a-z#0-9]+;/gi, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .substring(0, 160);
    }

    function getBookmarkRecordInfo(bookmark, categoryNames) {
        const topicId = String(bookmark?.topic_id ?? '');
        if (!/^\d+$/.test(topicId)) return null;

        const baseTitle = String(bookmark.title || bookmark.fancy_title || '').trim() || `话题 ${topicId}`;
        const topicPath = normalizeBookmarkTopicUrl(bookmark.bookmarkable_url, topicId) || `/t/${topicId}`;
        const postNumber = String(bookmark.linked_post_number ?? '');
        const postId = String(bookmark.bookmarkable_id ?? '');
        const tags = [...new Set((bookmark.tags || []).map(tag => String(tag?.name || '').trim()).filter(Boolean))];
        const category = categoryNames?.get(String(bookmark.category_id)) || '';

        // 楼层书签按该楼层收藏（与话题页楼层星标写入的数据一致），1 楼书签与话题书签按话题收藏
        if (bookmark.bookmarkable_type === 'Post' && /^\d+$/.test(postId) && /^\d+$/.test(postNumber) && postNumber !== '1') {
            return {
                id: `${topicId}_${postId}`,
                topicId: topicId,
                postId: postId,
                postNumber: postNumber,
                title: `${baseTitle} - #${postNumber}`,
                url: `${topicPath}/${postNumber}`,
                category: category,
                tags: tags,
                replyPreview: getBookmarkExcerpt(bookmark.excerpt),
                addedAt: Date.now(),
                isPost: true
            };
        }

        return {
            id: `${topicId}_${topicId}`,
            topicId: topicId,
            title: baseTitle,
            url: topicPath,
            category: category,
            tags: tags,
            addedAt: Date.now()
        };
    }

    function addBookmarkFavorites(favorites, infos, folder) {
        const ownedIds = new Set(Object.keys(favorites));
        const ownedTopicIds = new Set(Object.keys(favorites).map(id => String(id).split('_')[0]));
        let imported = 0;
        let skipped = 0;

        infos.forEach(info => {
            if (!info) return;

            const isReplyLevel = Boolean(info.isPost) && String(info.postNumber) !== '1';
            // 楼层收藏只与同一楼层去重；话题级收藏只要该话题已有任意收藏就跳过
            if (ownedIds.has(info.id) || (!isReplyLevel && ownedTopicIds.has(String(info.topicId)))) {
                skipped += 1;
                return;
            }

            favorites[info.id] = { ...info, folder: folder };
            ownedIds.add(info.id);
            if (!isReplyLevel) ownedTopicIds.add(String(info.topicId));
            imported += 1;
        });

        return { imported, skipped };
    }

    function getBookmarkTopicInfo(row) {
        const titleLink = row.querySelector('a.title');
        if (!titleLink) return null;

        const topicId = titleLink.getAttribute('data-topic-id');
        if (!topicId) return null;

        const href = titleLink.getAttribute('href') || '';
        const topicPath = normalizeBookmarkTopicUrl(href, topicId);

        let pathname = href.split(/[?#]/)[0];
        try {
            pathname = new URL(href, window.location.origin).pathname;
        } catch (e) {
            // Keep original relative pathname if URL parsing fails.
        }
        const routeParts = getStoredTopicRouteParts(pathname, String(topicId));
        const rawPostId = row.getAttribute('data-post-id') ||
            titleLink.getAttribute('data-post-id') ||
            row.querySelector('[data-post-id]')?.getAttribute('data-post-id') || '';
        const postId = /^\d+$/.test(rawPostId) ? rawPostId : '';
        const rawPostNumber = row.getAttribute('data-post-number') ||
            titleLink.getAttribute('data-post-number') ||
            routeParts?.trailingSegments?.[routeParts.trailingSegments.length - 1] || '';
        const postNumber = /^\d+$/.test(rawPostNumber) ? rawPostNumber : '';

        const categoryEl = row.querySelector('.badge-category__name');
        const category = categoryEl ? categoryEl.textContent.trim() : '';
        const tagsEls = row.querySelectorAll('.discourse-tag');
        const tags = [...new Set(Array.from(tagsEls).map(t => t.textContent.trim()))];
        const baseTitle = titleLink.textContent.trim();

        if (postNumber && postNumber !== '1') {
            return {
                id: postId ? `${topicId}_${postId}` : `${topicId}_p${postNumber}`,
                topicId: topicId,
                postId: postId || undefined,
                postNumber: postNumber,
                title: `${baseTitle} - #${postNumber}`,
                url: `${topicPath}/${postNumber}`,
                category: category,
                tags: tags,
                addedAt: Date.now(),
                isPost: true
            };
        }

        return {
            id: `${topicId}_${topicId}`,
            topicId: topicId,
            postId: postId || undefined,
            title: baseTitle,
            url: topicPath,
            category: category,
            tags: tags,
            addedAt: Date.now()
        };
    }

    function insertBookmarkImportButton() {
        if (!isBookmarkPage()) return;

        const rows = getBookmarkRows();
        const headerCell = rows[0]?.closest('table')?.querySelector('thead tr th:last-child');
        if (!headerCell) return;

        let btn = headerCell.querySelector('.ld-fav-bookmark-import-btn');
        if (!btn) {
            btn = document.createElement('button');
            btn.className = 'ld-fav-bookmark-import-btn';
            btn.type = 'button';
            btn.innerHTML = '&#x5BFC;&#x5165;&#x6536;&#x85CF;';
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                showBookmarkBulkImportDialog(btn);
            });
            headerCell.appendChild(btn);
        }

        btn.disabled = rows.length === 0;
        btn.title = rows.length === 0
            ? '当前没有可导入的书签'
            : `导入书签到收藏夹（当前列表 ${rows.length} 个）`;
    }

    let bookmarkBulkImportRunning = false;
    let bookmarkBulkImportAnchor = null;

    function applyBulkImportFolderSelection(folder) {
        const folderBox = document.getElementById('ld-fav-bulk-import-folder');
        const folderList = document.getElementById('ld-fav-bulk-import-folder-list');
        const newFolderRow = document.getElementById('ld-fav-bulk-import-new-folder-btn');
        const newFolderInput = document.getElementById('ld-fav-bulk-import-new-folder');

        folderBox.dataset.value = folder;
        newFolderRow.classList.remove('active');
        newFolderInput.value = '';
        newFolderInput.style.display = 'none';
        folderList.querySelectorAll('.ld-fav-folder-item').forEach(item => {
            const selected = item.dataset.folder === folder;
            item.classList.toggle('selected', selected);
            item.setAttribute('aria-selected', String(selected));
        });
    }

    function renderBulkImportFolders(selectedFolder) {
        const folderList = document.getElementById('ld-fav-bulk-import-folder-list');
        folderList.innerHTML = getFolders().map(folder => `
            <div class="ld-fav-folder-item" data-folder="${escapeHtml(folder)}" role="option" aria-selected="false">
                <span>${escapeHtml(folder)}</span>
            </div>
        `).join('');
        applyBulkImportFolderSelection(selectedFolder);
    }

    function showBookmarkBulkImportDialog(referenceElement) {
        const dialog = document.getElementById('ld-fav-bulk-import-dialog');
        const folderBox = document.getElementById('ld-fav-bulk-import-folder');
        const newFolderInput = document.getElementById('ld-fav-bulk-import-new-folder');
        const confirmBtn = document.getElementById('ld-fav-bulk-import-confirm');

        confirmBtn.disabled = bookmarkBulkImportRunning;
        confirmBtn.textContent = bookmarkBulkImportRunning ? '获取中…' : '开始导入';
        newFolderInput.disabled = bookmarkBulkImportRunning;
        folderBox.classList.toggle('disabled', bookmarkBulkImportRunning);

        renderBulkImportFolders(getFolders()[0] || '');

        bookmarkBulkImportAnchor = referenceElement;
        dialog.style.visibility = 'hidden';
        dialog.classList.add('show');
        dialog.scrollTop = 0;
        positionBookmarkBulkImportDialog();
        dialog.style.visibility = '';
    }

    function positionBookmarkBulkImportDialog() {
        const dialog = document.getElementById('ld-fav-bulk-import-dialog');
        const anchor = bookmarkBulkImportAnchor;
        if (!dialog || !anchor || !dialog.classList.contains('show')) return;

        const margin = 12;
        dialog.style.position = 'fixed';
        dialog.style.transform = 'none';
        dialog.style.left = '0px';
        dialog.style.top = '0px';
        dialog.style.right = 'auto';
        dialog.style.bottom = 'auto';

        // 打开时 max-height/padding 还在过渡，先去掉过渡量出最终尺寸再算位置
        const transition = dialog.style.transition;
        dialog.style.transition = 'none';
        const width = dialog.offsetWidth;
        const height = dialog.offsetHeight;
        dialog.style.transition = transition;

        const rect = anchor.getBoundingClientRect();
        const anchorVisible = rect.bottom > 0 && rect.top < window.innerHeight &&
            rect.right > 0 && rect.left < window.innerWidth;

        // 按钮在视口外（页面已滚动或表格横向滚动）时居中显示，否则贴着按钮并夹在视口内
        let left;
        let top;
        if (anchorVisible) {
            left = rect.right - width;
            top = rect.bottom + 8;
            if (top + height > window.innerHeight - margin) {
                const aboveTop = rect.top - height - 8;
                top = aboveTop >= margin ? aboveTop : window.innerHeight - height - margin;
            }
        } else {
            left = (window.innerWidth - width) / 2;
            top = (window.innerHeight - height) / 2;
        }
        left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
        top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));

        dialog.style.left = `${Math.round(left)}px`;
        dialog.style.top = `${Math.round(top)}px`;
    }

    function hideBookmarkBulkImportDialog() {
        const dialog = document.getElementById('ld-fav-bulk-import-dialog');
        dialog.classList.remove('show');
    }

    function showToast(message) {
        let toast = document.getElementById('ld-fav-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'ld-fav-toast';
            toast.className = 'ld-fav-toast';
            document.body.appendChild(toast);
        }

        if (toast._timer) clearTimeout(toast._timer);
        toast.textContent = message;
        toast.classList.add('show');
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2400);
    }

    async function confirmBookmarkBulkImport() {
        if (bookmarkBulkImportRunning) return;

        const folderPicker = document.getElementById('ld-fav-bulk-import-folder');
        const newFolderInput = document.getElementById('ld-fav-bulk-import-new-folder');
        const confirmBtn = document.getElementById('ld-fav-bulk-import-confirm');
        const newFolder = newFolderInput.value.trim();
        const folder = newFolder || folderPicker.dataset.value;
        if (!folder) return;

        const visibleInfos = getBookmarkRows().map(getBookmarkTopicInfo);
        const searchTerm = getBookmarkSearchTerm();
        let infos = visibleInfos;
        let scope = '当前列表';
        bookmarkBulkImportRunning = true;
        confirmBtn.disabled = true;
        confirmBtn.textContent = '获取中…';
        newFolderInput.disabled = true;
        folderPicker.classList.add('disabled');

        try {
            const result = await fetchAllBookmarks(count => {
                confirmBtn.textContent = `获取中… ${count}`;
            });
            if (result) {
                const { records, complete } = result;
                const categoryNames = await getSiteCategoryNames();
                infos = records.map(record => getBookmarkRecordInfo(record, categoryNames));
                scope = complete
                    ? `${searchTerm ? '搜索结果中的' : '全部'} ${records.length} 个书签`
                    : `仅成功获取的 ${records.length} 个书签，分页未完成`;
            }
        } catch {
            scope = '获取失败，已改用当前列表';
        } finally {
            bookmarkBulkImportRunning = false;
            confirmBtn.disabled = false;
            confirmBtn.textContent = '开始导入';
            newFolderInput.disabled = false;
            folderPicker.classList.remove('disabled');
        }

        const folders = getFolders();
        if (!newFolder && !folders.includes(folder)) {
            showToast('目标收藏夹已移除，请重新选择');
            return;
        }

        if (newFolder) {
            if (!folders.includes(newFolder)) {
                folders.push(newFolder);
                saveFolders(folders);
            }
        }

        const favorites = getFavorites();
        const result = addBookmarkFavorites(favorites, infos, folder);
        if (result.imported) saveFavorites(favorites);
        hideBookmarkBulkImportDialog();
        insertBookmarkFavButtons();
        insertTopicListFavBadges();
        insertBookmarkImportButton();
        showToast(`导入完成（${scope}）：新增 ${result.imported} 个，跳过 ${result.skipped} 个`);
    }

    function insertBookmarkFavButtons() {
        if (!isBookmarkPage()) return;

        const rows = getBookmarkRows();
        if (!rows.length) return;

        const favorites = getFavoritesSnapshot();
        rows.forEach(row => {
            const topicInfo = getBookmarkTopicInfo(row);
            if (!topicInfo) return;

            let btn = row.querySelector('.ld-fav-bookmark-btn');
            if (btn) {
                updateBookmarkBtnState(btn, topicInfo, favorites);
                return;
            }

            btn = document.createElement('button');
            btn.className = 'ld-fav-bookmark-btn';
            btn.type = 'button';
            updateBookmarkBtnState(btn, topicInfo, favorites);

            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (bmHoverTimer) { clearTimeout(bmHoverTimer); bmHoverTimer = null; }
                clearAddDialogCloseTimer();

                const latestInfo = getBookmarkTopicInfo(row) || topicInfo;
                const favs = getFavorites();
                const existingFav = findBookmarkRowFavorite(favs, latestInfo);
                if (existingFav) {
                    delete favs[existingFav.id];
                    saveFavorites(favs);
                    updateBookmarkBtnState(btn, latestInfo, favs);
                    hideAddDialog(true);
                    insertPostFavButtons();
                    insertTopicListFavBadges();
                } else {
                    showAddDialog({ ...latestInfo, _triggerBtn: btn }, btn);
                }
            });

            let bmHoverTimer = null;
            btn.addEventListener('mouseenter', () => {
                clearAddDialogCloseTimer();
                const latestInfo = getBookmarkTopicInfo(row) || topicInfo;
                const favs = getFavoritesSnapshot();
                const existingFav = findBookmarkRowFavorite(favs, latestInfo);
                if (!existingFav) return;
                bmHoverTimer = setTimeout(() => {
                    bmHoverTimer = null;
                    showChangeFolderDialog(existingFav, btn);
                }, FAVORITE_HOVER_DELAY);
            });
            btn.addEventListener('mouseleave', () => {
                if (bmHoverTimer) { clearTimeout(bmHoverTimer); bmHoverTimer = null; }
            });

            const actionsTd = row.querySelector('td:last-child');
            if (actionsTd) {
                const details = actionsTd.querySelector('details');
                if (details) {
                    actionsTd.insertBefore(btn, details);
                } else {
                    actionsTd.insertBefore(btn, actionsTd.firstChild);
                }
            }
        });
    }

    function createFolderChangeButton(className, getFavorite) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = className;
        button.setAttribute('aria-controls', 'ld-fav-add-dialog');
        button.setAttribute('aria-expanded', 'false');
        const label = document.createElement('span');
        label.className = 'ld-fav-folder-trigger-label';
        const chevron = document.createElement('span');
        chevron.className = 'ld-fav-folder-trigger-chevron';
        chevron.setAttribute('aria-hidden', 'true');
        button.append(label, chevron);
        button.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            if (button.getAttribute('aria-expanded') === 'true') {
                hideAddDialog(true);
                return;
            }
            const favorite = getFavorite();
            if (!favorite) return;
            showChangeFolderDialog(favorite, button);
            button.setAttribute('aria-expanded', 'true');
            const dialog = document.getElementById('ld-fav-add-dialog');
            const selectedOption = document.querySelector('#ld-fav-folder-list .selected');
            selectedOption?.focus({ preventScroll: true });
            ensureSelectedFolderVisible(dialog);
        });
        return button;
    }

    function updateFolderChangeButton(button, text, tooltip) {
        if (button.firstElementChild.textContent !== text) button.firstElementChild.textContent = text;
        if (button.title !== tooltip) button.title = tooltip;
        if (button.getAttribute('aria-label') !== tooltip) button.setAttribute('aria-label', tooltip);
    }

    function updatePostBtnState(btn, postId, postElement, cachedFavorites) {
        const topicId = getTopicId();
        const favorites = cachedFavorites || getFavorites();
        const existingFav = getFavoriteForPost(favorites, topicId, postId, postElement);
        const hasFav = Boolean(existingFav);
        const folderName = existingFav?.folder || '默认收藏';
        const icon = hasFav ? '★' : '☆';
        const label = hasFav ? `已收藏到「${folderName}」· 点击取消收藏` : '收藏此回复';
        btn.classList.toggle('favorited', hasFav);
        if (btn.textContent !== icon) btn.textContent = icon;
        if (btn.title !== label) btn.title = label;
        if (btn.getAttribute('aria-label') !== label) btn.setAttribute('aria-label', label);

        const nextEl = btn.nextElementSibling;
        let tag = nextEl?.classList?.contains('ld-fav-post-folder-tag') ? nextEl : null;
        if (hasFav) {
            if (!tag && btn.parentNode) {
                tag = createFolderChangeButton('ld-fav-post-folder-tag', () =>
                    getFavoriteForPost(getFavorites(), getTopicId(), postId, postElement)
                );
                btn.after(tag);
            }
            if (tag) updateFolderChangeButton(tag, folderName, `切换收藏夹，当前为「${folderName}」`);
        } else {
            tag?.remove();
        }
    }

    let cachedTopicListRaw = null;
    let cachedTopicListMap = new Map();

    function getTopicListFavoritesMap() {
        const raw = GM_getValue(STORAGE_KEY, '{}');
        if (raw === cachedTopicListRaw) return cachedTopicListMap;

        const favorites = getFavorites();
        const map = new Map();
        Object.values(favorites || {}).forEach(fav => {
            const tid = getStoredFavoriteTopicId(fav);
            if (!tid) return;
            let entry = map.get(tid);
            if (!entry) {
                entry = { items: [], folders: new Map(), hasWholeTopic: false };
                map.set(tid, entry);
            }
            entry.items.push(fav);
            const folder = fav.folder || '默认收藏';
            const floor = Number(fav.postNumber) || 1;
            if (!entry.folders.has(folder)) entry.folders.set(folder, new Set());
            entry.folders.get(folder).add(floor);
            if (floor === 1) entry.hasWholeTopic = true;
        });
        cachedTopicListRaw = raw;
        cachedTopicListMap = map;
        return map;
    }

    function describeTopicListFolders(entry) {
        return [...entry.folders].map(([folder, floors]) => {
            const labels = [...floors].sort((a, b) => a - b).map(f => f === 1 ? '整帖' : `#${f}`);
            return `${folder}（${labels.join('、')}）`;
        }).join('；');
    }

    function extractTopicIdFromListRow(row) {
        const attrId = row.getAttribute('data-topic-id');
        if (/^\d+$/.test(attrId || '')) return attrId;
        const titleLink = row.querySelector('a.title[href], a.raw-topic-link[href], a.topic-link[href], .main-link a[href]');
        const href = titleLink?.getAttribute('href') || '';
        const match = href.match(/\/(?:t|n\/topic)\/(?:.*?\/)?(\d+)(?:[/?#]|$)/);
        return match ? match[1] : null;
    }

    const TOPIC_LIST_ROW_SELECTOR = '.topic-list-item, .latest-topic-list-item, .category-topic-link';
    const NATIVE_BOOKMARK_SELECTOR = '.topic-status.--bookmarked, .topic-status .d-icon-bookmark, .topic-statuses .d-icon-bookmark';

    function insertTopicListFavBadges() {
        const rows = document.querySelectorAll(TOPIC_LIST_ROW_SELECTOR);
        if (!rows.length) return;

        const topicMap = getTopicListFavoritesMap();
        rows.forEach(row => {
            if (row.classList.contains('bookmark-list-item')) return;
            const topicId = extractTopicIdFromListRow(row);
            const titleContainer = row.querySelector('.link-top-line') || row.querySelector('.main-link') || row;
            const titleLink = titleContainer.querySelector('a.title, a.raw-topic-link, a.topic-link');
            if (!titleLink) return;

            const existingBadge = titleContainer.querySelector('.ld-fav-topic-badge');
            const entry = topicId ? topicMap.get(topicId) : null;
            const isBookmarked = Boolean(row.querySelector(NATIVE_BOOKMARK_SELECTOR));

            if (!entry && !isBookmarked) {
                if (existingBadge) existingBadge.remove();
                return;
            }

            let text = '';
            let tooltip = '';
            let isBookmarkOnly = false;

            if (entry) {
                const folderNames = [...entry.folders.keys()];
                const extra = folderNames.length > 1 ? ` +${folderNames.length - 1}` : '';
                if (entry.hasWholeTopic) {
                    text = `整帖 · ${folderNames[0]}${extra}`;
                } else {
                    text = `楼层 · ${folderNames[0]}${extra}`;
                }
                const tipParts = [`已收藏到: ${describeTopicListFolders(entry)}`];
                if (isBookmarked) tipParts.push('含站内书签');
                tipParts.push('点击切换收藏夹');
                tooltip = tipParts.join(' | ');
            } else {
                isBookmarkOnly = true;
                text = '🔖 站内书签';
                tooltip = '已加入站内书签（尚未导入插件收藏夹）';
            }

            let badge = existingBadge;
            if (!badge || badge.classList.contains('is-bookmark') !== isBookmarkOnly) {
                if (isBookmarkOnly) {
                    badge = document.createElement('span');
                    badge.className = 'ld-fav-topic-badge is-bookmark';
                } else {
                    badge = createFolderChangeButton('ld-fav-topic-badge', () =>
                        getTopicListFavoritesMap().get(extractTopicIdFromListRow(row))?.items[0]
                    );
                }
                if (existingBadge) {
                    existingBadge.replaceWith(badge);
                } else if (titleLink.parentNode === titleContainer) {
                    titleContainer.insertBefore(badge, titleLink.nextSibling);
                } else {
                    titleContainer.appendChild(badge);
                }
            }
            if (isBookmarkOnly) {
                if (badge.textContent !== text) badge.textContent = text;
                if (badge.title !== tooltip) badge.title = tooltip;
            } else {
                updateFolderChangeButton(badge, text, tooltip);
            }
        });
    }

    function insertTopicHeaderFavBadge(cachedFavorites) {
        const topicId = getTopicId();
        const titleEl = document.querySelector('#topic-title h1, .header-title .topic-link');
        if (!titleEl) return;

        const adjacentTag = titleEl.nextElementSibling;
        const existingTag = titleEl.matches('a')
            ? adjacentTag?.matches('.ld-fav-topic-header-tag') && adjacentTag
            : titleEl.querySelector('.ld-fav-topic-header-tag');
        if (!topicId) {
            if (existingTag) existingTag.remove();
            return;
        }

        const matchedFavs = cachedFavorites
            ? Object.values(cachedFavorites).filter(f => getStoredFavoriteTopicId(f) === topicId)
            : (getTopicListFavoritesMap().get(topicId)?.items || []);
        if (!matchedFavs.length) {
            if (existingTag) existingTag.remove();
            return;
        }

        const folders = [...new Set(matchedFavs.map(f => f.folder || '默认收藏'))];
        const text = folders.length === 1 ? folders[0] : `${folders[0]} +${folders.length - 1}`;
        const tooltip = `当前话题已收藏到: ${folders.join('、')} · 点击切换收藏夹`;

        const tag = existingTag || createFolderChangeButton('ld-fav-topic-header-tag', () =>
            getTopicListFavoritesMap().get(getTopicId())?.items[0]
        );
        if (!existingTag) {
            if (titleEl.matches('a')) titleEl.after(tag);
            else titleEl.appendChild(tag);
        }
        updateFolderChangeButton(tag, text, tooltip);
    }

    function init() {
        createDialogs();
        insertSidebarButton();
        insertPostFavButtons();
        insertBookmarkFavButtons();
        insertTopicListFavBadges();
        insertBookmarkImportButton();
        applyTheme(getTheme());
        applyDisplayMode(getDisplayMode());
        loadCategoryOrder();
        if (typeof GM_registerMenuCommand === 'function') {
            GM_registerMenuCommand('打开收藏夹', showFavoritesPanel);
        }
        setTimeout(runAutoSyncIfNeeded, 2000);

        document.getElementById('ld-fav-new-folder-cancel').addEventListener('click', hideNewFolderDialog);
        document.getElementById('ld-fav-new-folder-confirm').addEventListener('click', createNewFolder);
        document.getElementById('ld-fav-bulk-import-cancel').addEventListener('click', hideBookmarkBulkImportDialog);
        document.getElementById('ld-fav-bulk-import-confirm').addEventListener('click', confirmBookmarkBulkImport);

        const bulkImportFolderList = document.getElementById('ld-fav-bulk-import-folder-list');
        const bulkImportNewFolderRow = document.getElementById('ld-fav-bulk-import-new-folder-btn');
        const bulkImportNewFolderInput = document.getElementById('ld-fav-bulk-import-new-folder');

        bulkImportFolderList.addEventListener('click', (e) => {
            const item = e.target.closest('.ld-fav-folder-item[data-folder]');
            if (!item || bookmarkBulkImportRunning) return;
            // 就地改状态，不重建列表：重建会把事件目标从文档里摘掉，document 上的"点外部关闭"判断会误判并关弹窗
            applyBulkImportFolderSelection(item.dataset.folder);
        });

        bulkImportNewFolderRow.addEventListener('click', () => {
            if (bookmarkBulkImportRunning) return;
            bulkImportNewFolderRow.classList.add('active');
            bulkImportFolderList.querySelectorAll('.ld-fav-folder-item').forEach(item => {
                item.classList.remove('selected');
                item.setAttribute('aria-selected', 'false');
            });
            bulkImportNewFolderInput.value = '';
            bulkImportNewFolderInput.style.display = '';
            bulkImportNewFolderInput.focus();
        });

        bulkImportNewFolderInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') confirmBookmarkBulkImport();
        });

        window.addEventListener('resize', () => {
            positionBookmarkBulkImportDialog();
        });

        document.addEventListener('click', (e) => {
            const addDialog = document.getElementById('ld-fav-add-dialog');
            const newFolderDialog = document.getElementById('ld-fav-new-folder-dialog');
            const bulkImportDialog = document.getElementById('ld-fav-bulk-import-dialog');
            const isFavBtn = e.target.closest('.ld-fav-post-btn, .ld-fav-post-folder-tag, .ld-fav-topic-badge, .ld-fav-topic-header-tag, .ld-fav-bookmark-btn, .ld-fav-bookmark-import-btn');

            if (!addDialog.contains(e.target) && !newFolderDialog.contains(e.target) && !isFavBtn) {
                hideAddDialog();
                hideNewFolderDialog();
            }
            if (!bulkImportDialog.contains(e.target) && !isFavBtn) {
                hideBookmarkBulkImportDialog();
            }
        });

        window.addEventListener('scroll', scheduleAddDialogPosition, { passive: true });
        window.addEventListener('resize', scheduleAddDialogPosition);

        const addDialog = document.getElementById('ld-fav-add-dialog');
        addDialog.addEventListener('wheel', containDialogWheel, { passive: false });
        addDialog.addEventListener('mouseenter', () => {
            clearAddDialogCloseTimer();
        });
        document.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || event.defaultPrevented) return;
            const newFolderDialog = document.getElementById('ld-fav-new-folder-dialog');
            if (newFolderDialog?.classList.contains('show')) {
                event.preventDefault();
                hideNewFolderDialog();
                return;
            }
            if (addDialog.classList.contains('show')) {
                const trigger = pendingFavorite?._triggerBtn;
                event.preventDefault();
                hideAddDialog();
                trigger?.focus({ preventScroll: true });
                return;
            }
            const bulkImportDialog = document.getElementById('ld-fav-bulk-import-dialog');
            if (bulkImportDialog?.classList.contains('show')) {
                event.preventDefault();
                hideBookmarkBulkImportDialog();
                return;
            }
            const confirmDialog = document.getElementById('ld-fav-confirm-dialog');
            if (confirmDialog?.classList.contains('show')) {
                event.preventDefault();
                document.getElementById('ld-fav-confirm-cancel')?.click();
                return;
            }
            const inputDialog = document.getElementById('ld-fav-input-dialog');
            if (inputDialog?.classList.contains('show')) {
                event.preventDefault();
                document.getElementById('ld-fav-input-cancel')?.click();
                return;
            }
            const panel = document.getElementById('ld-fav-panel');
            if (panel?.classList.contains('show')) {
                if (panel.querySelector('.ld-fav-panel-rename-input')) return;
                event.preventDefault();
                hideFavoritesPanel();
            }
        });

        // 监听系统配色或站点暗色主题切换，在「跟随网站」模式下实时同步调色板
        const syncSitePalette = () => {
            if (getDisplayMode() === 'system') captureSitePalette();
        };
        const darkMediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
        darkMediaQuery?.addEventListener?.('change', syncSitePalette);
        const themeObserver = new MutationObserver(syncSitePalette);
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class', 'data-color-scheme']
        });

        let lastUrl = window.location.href;
        let uiSyncTimer = null;
        const scheduleUiSync = (delay = 120) => {
            if (uiSyncTimer) return;
            uiSyncTimer = setTimeout(() => {
                uiSyncTimer = null;
                insertSidebarButton();
                insertPostFavButtons();
                insertBookmarkFavButtons();
                insertBookmarkImportButton();
                insertTopicListFavBadges();
            }, delay);
        };

        const wrapHistoryMethod = (methodName) => {
            const original = history[methodName];
            if (typeof original !== 'function' || original._ldFavWrapped) return;
            const wrapped = function(...args) {
                const ret = original.apply(this, args);
                if (window.location.href !== lastUrl) {
                    lastUrl = window.location.href;
                    scheduleUiSync(150);
                }
                return ret;
            };
            wrapped._ldFavWrapped = true;
            history[methodName] = wrapped;
        };
        wrapHistoryMethod('pushState');
        wrapHistoryMethod('replaceState');

        const favoriteUiSelector = '#ld-fav-panel, .ld-fav-dialog, .ld-fav-post-btn, .ld-fav-post-folder-tag, .ld-fav-topic-badge, .ld-fav-topic-header-tag, .ld-fav-bookmark-btn, .ld-fav-bookmark-import-btn, .ld-fav-sidebar-item';
        const observer = new MutationObserver((mutations) => {
            let hasOutsideChange = false;
            for (const m of mutations) {
                const target = m.target.nodeType === 1 ? m.target : m.target.parentElement;
                if (target?.closest?.(favoriteUiSelector)) continue;

                const onlyFavoriteUiChanged = m.addedNodes.length > 0 && m.removedNodes.length === 0 &&
                    Array.from(m.addedNodes).every(node => node.matches?.(favoriteUiSelector));
                if (onlyFavoriteUiChanged) continue;

                hasOutsideChange = true;
                break;
            }
            if (!hasOutsideChange) return;
            if (window.location.href !== lastUrl) {
                lastUrl = window.location.href;
                scheduleUiSync(250);
            } else {
                scheduleUiSync(120);
            }
        });
        window.addEventListener('popstate', () => scheduleUiSync(150));
        window.addEventListener('focus', () => scheduleUiSync(150));
        const observeRoot = document.getElementById('main') || document.body;
        observer.observe(observeRoot, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
