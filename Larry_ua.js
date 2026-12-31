(function () {
    'use strict';

    var styleId = 'lampa-cinema-ui';
    var shopStyleId = 'lampa-candy-shop-style';
    var component = 'lampa_cinema_ui';
    var avengersMovieId = '1003596';
    var questRewards = {
        watch_one_hour: 50,
        watch_four_hours: 150,
        watch_ten_hours: 500,
        discover_movies: 100,
        discover_twenty_movies: 300,
        find_avengers: 250
    };
    var shopMenuButton = null;
    var questsMenuButton = null;
    var style = document.getElementById(styleId);
    var rainbowGradient = 'linear-gradient(90deg, #ff3158, #ff9d2e, #ffe14a, #45d483, #36c5f0, #6375ff, #c653ec, #ff3158)';
    var palettes = {
        mint: { accent: '#75f0ce', ink: '#10241d' },
        emerald: { accent: '#55d6a1', ink: '#10241d' },
        green: { accent: '#70d572', ink: '#102416' },
        lime: { accent: '#b5e65b', ink: '#1b260e' },
        yellow: { accent: '#f2e86d', ink: '#26240b' },
        gold: { accent: '#ffd166', ink: '#2a1d08' },
        amber: { accent: '#ffb45c', ink: '#2c1b08' },
        orange: { accent: '#ff9252', ink: '#2c1608' },
        coral: { accent: '#ff7770', ink: '#2c1010' },
        red: { accent: '#f35f74', ink: '#2b0c14' },
        rose: { accent: '#ff86a8', ink: '#2b101a' },
        pink: { accent: '#ff82cf', ink: '#2b1023' },
        fuchsia: { accent: '#e77eff', ink: '#25102b' },
        purple: { accent: '#cd8bff', ink: '#21112c' },
        violet: { accent: '#ab95ff', ink: '#19132b' },
        indigo: { accent: '#9297ff', ink: '#14182c' },
        blue: { accent: '#70a6ff', ink: '#101c30' },
        sky: { accent: '#75d2ff', ink: '#10212c' },
        cyan: { accent: '#61e6ed', ink: '#102529' },
        teal: { accent: '#51e6d0', ink: '#102622' },
        chartreuse: { accent: '#c5f36a', ink: '#1d260e' },
        spring: { accent: '#72f5aa', ink: '#10271b' },
        grass: { accent: '#54c96b', ink: '#102416' },
        fern: { accent: '#3ba875', ink: '#10241b' },
        seafoam: { accent: '#7fe3b2', ink: '#10241c' },
        pistachio: { accent: '#b4df87', ink: '#1a260f' },
        lemon: { accent: '#f5f36a', ink: '#26240b' },
        canary: { accent: '#ffe65c', ink: '#29220a' },
        sunflower: { accent: '#ffd447', ink: '#2a2108' },
        saffron: { accent: '#f6b93b', ink: '#2a1c08' },
        mustard: { accent: '#d9aa32', ink: '#281e08' },
        honey: { accent: '#f8c66b', ink: '#2b1d0a' },
        tangerine: { accent: '#ff9e46', ink: '#2c1908' },
        peach: { accent: '#ffb18e', ink: '#2c1710' },
        apricot: { accent: '#ff9f7a', ink: '#2b1510' },
        scarlet: { accent: '#ff4356', ink: '#2b0c14' },
        vermilion: { accent: '#ef4d2e', ink: '#2a1009' },
        cherry: { accent: '#dc315b', ink: '#2b0c16' },
        raspberry: { accent: '#dd4781', ink: '#2b101c' },
        magenta: { accent: '#ec4caf', ink: '#2b1023' },
        blush: { accent: '#f39bb8', ink: '#2b151d' },
        lilac: { accent: '#d3a6ff', ink: '#21132b' },
        mauve: { accent: '#b67ac3', ink: '#21132b' },
        grape: { accent: '#8950c9', ink: '#1e102b' },
        periwinkle: { accent: '#9ba9ff', ink: '#15182b' },
        azure: { accent: '#418dfa', ink: '#101b2b' },
        cerulean: { accent: '#2aa9d4', ink: '#0e2229' },
        turquoise: { accent: '#38d5c4', ink: '#102622' },
        steel: { accent: '#7d9bb8', ink: '#121e2a' },
        ice: { accent: '#a9e8f4', ink: '#102329' },
        rainbow: { accent: '#ff3158', ink: '#270b12' }
    };
    var backgrounds = {
        midnight: { bg: '#090d15', panel: '#111925', soft: '#182332', rgb: '15, 24, 39' },
        oled: { bg: '#030405', panel: '#0b0d10', soft: '#15191e', rgb: '8, 10, 14' },
        plum: { bg: '#100a18', panel: '#1a1225', soft: '#241932', rgb: '27, 17, 39' },
        graphite: { bg: '#0b1017', panel: '#141c27', soft: '#1d2937', rgb: '20, 28, 39' },
        navy: { bg: '#071321', panel: '#0e2035', soft: '#17304b', rgb: '14, 32, 53' },
        ocean: { bg: '#06151c', panel: '#0d252f', soft: '#153641', rgb: '13, 37, 47' },
        arctic: { bg: '#08171d', panel: '#102a32', soft: '#1a3b45', rgb: '16, 42, 50' },
        forest: { bg: '#08160e', panel: '#11251a', soft: '#1b3525', rgb: '17, 37, 26' },
        jade: { bg: '#071915', panel: '#0e2b25', soft: '#164037', rgb: '14, 43, 37' },
        olive: { bg: '#151609', panel: '#282910', soft: '#3a3b19', rgb: '40, 41, 16' },
        bronze: { bg: '#170f07', panel: '#2a1b0b', soft: '#3d2911', rgb: '42, 27, 11' },
        ember: { bg: '#190b07', panel: '#2c160e', soft: '#402116', rgb: '44, 22, 14' },
        ruby: { bg: '#18080d', panel: '#2b111a', soft: '#401b28', rgb: '43, 17, 26' },
        crimson: { bg: '#1a0810', panel: '#2f101d', soft: '#451b2c', rgb: '47, 16, 29' },
        rosewood: { bg: '#190b13', panel: '#2e1723', soft: '#442234', rgb: '46, 23, 35' },
        lavender: { bg: '#120e1c', panel: '#211b31', soft: '#302744', rgb: '33, 27, 49' },
        iris: { bg: '#110b1e', panel: '#201637', soft: '#30234d', rgb: '32, 22, 55' },
        cobalt: { bg: '#080f26', panel: '#111d40', soft: '#1a2d59', rgb: '17, 29, 64' },
        royal: { bg: '#0b0a20', panel: '#19183a', soft: '#252757', rgb: '25, 24, 58' },
        slate: { bg: '#0c1119', panel: '#171f2b', soft: '#222d3b', rgb: '23, 31, 43' },
        storm: { bg: '#0b171e', panel: '#162731', soft: '#203946', rgb: '22, 39, 49' },
        mocha: { bg: '#150e0a', panel: '#251a13', soft: '#36261b', rgb: '37, 26, 19' },
        obsidian: { bg: '#05070b', panel: '#0d1119', soft: '#161d29', rgb: '13, 17, 25' },
        sapphire: { bg: '#081126', panel: '#111f43', soft: '#1b315e', rgb: '17, 31, 67' },
        petrol: { bg: '#071719', panel: '#102d30', soft: '#194246', rgb: '16, 45, 48' },
        pine: { bg: '#09150b', panel: '#142619', soft: '#1e3823', rgb: '20, 38, 25' },
        burgundy: { bg: '#17070b', panel: '#2a1018', soft: '#401b27', rgb: '42, 16, 24' },
        amethyst: { bg: '#110a1d', panel: '#201437', soft: '#312151', rgb: '32, 20, 55' },
        copper: { bg: '#160c07', panel: '#2b1a10', soft: '#412815', rgb: '43, 26, 16' },
        charcoal: { bg: '#0b0c10', panel: '#191b21', soft: '#292c34', rgb: '25, 27, 33' }
    };
    var sizes = {
        normal: '16px',
        large: '18px',
        xlarge: '20px'
    };
    var menuDensities = {
        compact: { padding: '0.65em', text: '1.25em' },
        balanced: { padding: '0.9em', text: '1.4em' },
        spacious: { padding: '1.2em', text: '1.55em' }
    };
    var cardSizes = {
        compact: '10.75em',
        standard: '12.75em',
        large: '15em'
    };
    var menuOpacities = { subtle: 0.55, strong: 0.78, opaque: 0.96 };
    var menuWidths = { compact: '15em', standard: '18em', wide: '21em' };
    var menuIconSizes = { small: '0.9em', standard: '1em', large: '1.2em' };
    var menuShadows = {
        none: 'none',
        soft: '0 0.5em 2em rgba(0, 0, 0, 0.22)',
        strong: '0 0.7em 2.4em rgba(0, 0, 0, 0.42)'
    };
    var headerOpacities = { subtle: 0.58, strong: 0.82, opaque: 0.98 };
    var headerHeights = { compact: '0.92em', standard: '1em', tall: '1.1em' };
    var cornerWidths = { thin: '0.12em', standard: '0.2em', bold: '0.3em' };
    var posterSizes = { standard: 'w300', high: 'w500' };
    var surfaceOpacity = { clear: 0, subtle: 0.38, solid: 0.82 };
    var shapes = {
        square: { card: '0', control: '0.2em', focus: '0.3em' },
        soft: { card: '0.7em', control: '0.55em', focus: '1em' },
        round: { card: '1.1em', control: '0.9em', focus: '1.4em' }
    };
    var colorSettingNames = {
        accent: true,
        background: true,
        menu_background: true,
        menu_color: true,
        menu_text_color: true,
        menu_focus_color: true,
        menu_line_color: true,
        header_color: true,
        header_text_color: true,
        header_line_color: true,
        corner_color: true,
        surface_color: true,
        focus_color: true,
        row_title_color: true,
        card_title_color: true,
        badge_color: true,
        divider_color: true
    };
    var colorSettingDefaults = {
        accent: 'mint',
        background: 'midnight',
        menu_background: 'surface',
        menu_color: 'blue',
        menu_text_color: 'auto',
        menu_focus_color: 'mint',
        menu_line_color: 'cyan',
        header_color: 'blue',
        header_text_color: 'auto',
        header_line_color: 'cyan',
        corner_color: 'mint',
        surface_color: 'theme',
        focus_color: 'accent',
        row_title_color: 'default',
        card_title_color: 'default',
        badge_color: 'accent',
        divider_color: 'default'
    };
    var activeColorSetting = '';

    function setting(name, fallback) {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.field) {
            var value = Lampa.Storage.field('lcu_' + name);
            return value === undefined || value === null ? fallback : value;
        }
        return fallback;
    }

    function shopValue(name, fallback) {
        var value = window.Lampa && Lampa.Storage && Lampa.Storage.field ?
            Lampa.Storage.field('lcu_shop_' + name) : undefined;
        return value === undefined || value === null || value === 'undefined' || value === 'null' ?
            fallback : value;
    }

    function setShopValue(name, value) {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.set) {
            Lampa.Storage.set('lcu_shop_' + name, value);
        }
    }

    function candyBalance() {
        var balance = parseInt(shopValue('candies', 0), 10);
        return isFinite(balance) && balance > 0 ? balance : 0;
    }

    function setCandyBalance(balance) {
        setShopValue('candies', Math.max(0, Math.floor(balance)));
        updateShopDisplay();
    }

    function isShopAdmin() {
        var permit = window.Lampa && Lampa.Account && Lampa.Account.Permit;
        var account = permit && permit.account;
        return Boolean(permit && permit.token && account && account.email &&
            String(account.email).trim().toLowerCase() === 'kostyafilatov74@mail.com');
    }

    function grantAdminCurrency(currency, requestedAmount) {
        if (!isShopAdmin()) return;
        var amount = requestedAmount === undefined ?
            (currency === 'ice_cream' ? 1 : 100) : Number(requestedAmount);
        if (!isFinite(amount) || Math.floor(amount) !== amount ||
            amount < 1 || amount > 2147483647) {
            showShopMessage(Lampa.Lang.translate('lcu_shop_admin_invalid'));
            return;
        }
        if (currency === 'ice_cream') {
            setIceCreamBalance(Math.min(2147483647, iceCreamBalance() + amount));
        } else {
            setCandyBalance(Math.min(2147483647, candyBalance() + amount));
        }
        showShopMessage(Lampa.Lang.translate('lcu_shop_admin_granted')
            .replace('{count}', amount)
            .replace('{currency}', Lampa.Lang.translate(currency === 'ice_cream' ?
                'lcu_shop_ice_cream_balance' : 'lcu_shop_balance')));
    }

    function setIceCreamBalance(balance) {
        setShopValue('ice_cream', Math.max(0, Math.floor(balance)));
        updateShopDisplay();
    }

    function iceCreamBalance() {
        var balance = parseInt(shopValue('ice_cream', 0), 10);
        return isFinite(balance) && balance > 0 ? balance : 0;
    }

    function addIceCream() {
        setShopValue('ice_cream', iceCreamBalance() + 1);
        updateShopDisplay();
        showShopMessage(Lampa.Lang.translate('lcu_shop_ice_cream_claimed'));
    }

    function claimIceCreamGift() {
        var gift = document.getElementById('lcu-ice-cream-gift');
        if (!gift) return false;
        addIceCream();
        if (gift.parentNode) gift.parentNode.removeChild(gift);
        return true;
    }

    function configuredGradient() {
        if (!shopValue('gradient_owned', false)) return rainbowGradient;
        var maximum = shopValue('color_pack_owned', false) ? 4 : 3;
        var count = Math.max(2, Math.min(maximum, Number(setting('gradient_count', '2')) || 2));
        var stops = [];
        for (var index = 1; index <= count; index++) {
            var fallback = ['mint', 'cyan', 'violet', 'rose'][index - 1];
            var selected = palettes[setting('gradient_color_' + index, fallback)];
            stops.push(selected ? selected.accent : palettes[fallback].accent);
        }
        return 'linear-gradient(90deg, ' + stops.join(', ') + ')';
    }

    function rainbowAnimationEnabled() {
        return (!shopValue('gradient_owned', false) || setting('gradient_animated', true)) &&
            !setting('low_performance', false);
    }

    function solidColorOptions() {
        var options = {};
        for (var name in palettes) {
            if (Object.prototype.hasOwnProperty.call(palettes, name) && name !== 'rainbow') {
                options[name] = Lampa.Lang.translate('lcu_' + name);
            }
        }
        return options;
    }

    function updateShopDisplay() {
        if (!document.querySelector) return;
        var balance = document.querySelector('.lcu-shop-balance .settings-param__name');
        if (balance && window.Lampa && Lampa.Lang) {
            balance.textContent = Lampa.Lang.translate('lcu_shop_balance') + ': ' + candyBalance() +
                ' · ' + Lampa.Lang.translate('lcu_shop_ice_cream_balance') + ': ' + iceCreamBalance();
        }
        var christmas = document.querySelector('.lcu-shop-christmas .settings-param__name');
        if (christmas && window.Lampa && Lampa.Lang) {
            christmas.textContent = shopValue('christmas_owned', false) ?
                Lampa.Lang.translate(shopValue('christmas_enabled', true) ?
                    'lcu_shop_christmas_on' : 'lcu_shop_christmas_off') :
                Lampa.Lang.translate('lcu_shop_buy_christmas');
        }
        var gradients = document.querySelector('.lcu-shop-gradient .settings-param__name');
        if (gradients && window.Lampa && Lampa.Lang) {
            gradients.textContent = shopValue('gradient_owned', false) ?
                Lampa.Lang.translate('lcu_shop_gradient_owned') :
                Lampa.Lang.translate('lcu_shop_buy_gradient');
        }
        updateShopItemLabel('ocean_theme', 'lcu_shop_buy_ocean');
        updateShopItemLabel('sunset_theme', 'lcu_shop_buy_sunset');
        updateShopItemLabel('ice_cream_theme', 'lcu_shop_buy_ice_cream_theme');
        updateShopItemLabel('color_pack', 'lcu_shop_buy_color_pack');
    }

    function updateShopItemLabel(kind, buyKey) {
        if (!document.querySelector || !window.Lampa || !Lampa.Lang) return;
        var name = document.querySelector('.lcu-shop-item-' + kind + ' .settings-param__name');
        if (!name) return;
        var owned = shopValue(kind + '_owned', false);
        var toggleable = kind !== 'color_pack';
        var key = !owned ? buyKey : toggleable ?
            (shopValue(kind + '_enabled', true) ? 'lcu_shop_theme_on' : 'lcu_shop_theme_off') :
            kind === 'color_pack' ? 'lcu_shop_color_pack_owned' : 'lcu_shop_already_owned';
        name.textContent = Lampa.Lang.translate(key);
    }

    function updateGradientColorVisibility() {
        if (!document.querySelector) return;
        var thirdColor = document.querySelector('[data-name="lcu_gradient_color_3"]');
        if (thirdColor) thirdColor.style.display =
            Number(setting('gradient_count', '2')) >= 3 ? '' : 'none';
        var fourthColor = document.querySelector('[data-name="lcu_gradient_color_4"]');
        if (fourthColor) fourthColor.style.display =
            Number(setting('gradient_count', '2')) === 4 ? '' : 'none';
    }

    function showShopMessage(message, duration) {
        if (!document.body) return;
        var toast = document.getElementById('lcu-shop-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'lcu-shop-toast';
            toast.className = 'lcu-shop-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('lcu-shop-toast--visible');
        clearTimeout(window.lcu_shop_toast_timer);
        window.lcu_shop_toast_timer = setTimeout(function () {
            toast.classList.remove('lcu-shop-toast--visible');
        }, duration || 3200);
    }

    function questWatchSeconds() {
        var seconds = parseInt(shopValue('quest_watch_seconds', 0), 10);
        return isFinite(seconds) && seconds > 0 ? seconds : 0;
    }

    function questMovieIds() {
        var value = shopValue('quest_movie_ids', '');
        return typeof value === 'string' && value ? value.split(',') : [];
    }

    function questIsReady(name) {
        if (shopValue('quest_' + name + '_claimed', false)) return false;
        if (name === 'watch_one_hour') return questWatchSeconds() >= 60 * 60;
        if (name === 'watch_four_hours') return questWatchSeconds() >= 4 * 60 * 60;
        if (name === 'watch_ten_hours') return questWatchSeconds() >= 10 * 60 * 60;
        if (name === 'discover_movies') return questMovieIds().length >= 5;
        if (name === 'discover_twenty_movies') return questMovieIds().length >= 20;
        return name === 'find_avengers' && !!shopValue('quest_find_avengers_ready', false);
    }

    function questButtonText(name) {
        if (shopValue('quest_' + name + '_claimed', false)) {
            return Lampa.Lang.translate('lcu_shop_quest_completed');
        }
        if (questIsReady(name)) {
            return Lampa.Lang.translate('lcu_shop_quest_collect')
                .replace('{reward}', questRewards[name]);
        }
        if (name === 'watch_one_hour') {
            return Lampa.Lang.translate('lcu_shop_quest_watch_one_hour')
                .replace('{minutes}', Math.min(60, Math.floor(questWatchSeconds() / 60)))
                .replace('{reward}', questRewards[name]);
        }
        if (name === 'watch_four_hours') {
            return Lampa.Lang.translate('lcu_shop_quest_watch_four_hours')
                .replace('{minutes}', Math.min(240, Math.floor(questWatchSeconds() / 60)))
                .replace('{reward}', questRewards[name]);
        }
        if (name === 'watch_ten_hours') {
            return Lampa.Lang.translate('lcu_shop_quest_watch_ten_hours')
                .replace('{minutes}', Math.min(600, Math.floor(questWatchSeconds() / 60)))
                .replace('{reward}', questRewards[name]);
        }
        if (name === 'discover_movies') {
            return Lampa.Lang.translate('lcu_shop_quest_discover_movies')
                .replace('{count}', Math.min(5, questMovieIds().length))
                .replace('{reward}', questRewards[name]);
        }
        if (name === 'discover_twenty_movies') {
            return Lampa.Lang.translate('lcu_shop_quest_discover_twenty_movies')
                .replace('{count}', Math.min(20, questMovieIds().length))
                .replace('{reward}', questRewards[name]);
        }
        return Lampa.Lang.translate('lcu_shop_quest_find_avengers')
            .replace('{reward}', questRewards[name]);
    }

    function claimQuestReward(name, message, duration) {
        if (shopValue('quest_' + name + '_claimed', false)) {
            return;
        }
        if (!questIsReady(name)) {
            showShopMessage(Lampa.Lang.translate('lcu_shop_quest_progress'));
            return;
        }
        setShopValue('quest_' + name + '_claimed', true);
        setCandyBalance(Math.min(2147483647, candyBalance() + questRewards[name]));
        showShopMessage(message || Lampa.Lang.translate('lcu_shop_quest_completed')
            .replace('{reward}', questRewards[name]), duration || 10000);
    }

    function questMovieId(movie) {
        if (!movie || typeof movie !== 'object') return '';
        var id = movie.id || movie.tmdb_id || movie.movie_id;
        return id === undefined || id === null ? '' : String(id);
    }

    function startQuestSystem() {
        if (window.lcu_shop_quests_started || !window.Lampa || !Lampa.Storage ||
            !Lampa.Listener || !Lampa.Listener.follow) return;
        window.lcu_shop_quests_started = true;

        var activeMovieId = '';
        var activeVideo = null;
        var lastWallTime = 0;
        var lastVideoTime = 0;

        function recordMoviePage(event) {
            if (event.type !== 'complite' || !event.data || !event.data.movie) return;
            var movie = event.data.movie;
            var id = questMovieId(movie);
            if (!id) return;
            activeMovieId = id;

            var mediaType = movie.media_type || movie.type;
            if (mediaType && mediaType !== 'movie') return;
            var ids = questMovieIds();
            if (ids.length < 20 && ids.indexOf(id) === -1) {
                ids.push(id);
                setShopValue('quest_movie_ids', ids.join(','));
            }
        }

        function playerEvent(event) {
            if (event.data) {
                var data = event.data;
                var movie = data.movie || data.card;
                if (!movie && (data.media_type === 'movie' || data.type === 'movie')) {
                    movie = data;
                }
                var id = questMovieId(movie);
                if (id) activeMovieId = id;
            }
            if (event.type === 'start' && activeMovieId === avengersMovieId &&
                !shopValue('quest_find_avengers_claimed', false)) {
                setShopValue('quest_find_avengers_ready', true);
                claimQuestReward(
                    'find_avengers',
                    Lampa.Lang.translate('lcu_shop_quest_found')
                        .replace('{reward}', questRewards.find_avengers),
                    10000
                );
            }
            if (event.type === 'end' || event.type === 'destroy') {
                activeMovieId = '';
                activeVideo = null;
                lastWallTime = 0;
                lastVideoTime = 0;
            }
        }

        function trackPlayback() {
            var video = document.querySelector('.player video');
            var now = Date.now();
            if (!video || video.paused || video.ended || !isFinite(video.currentTime)) {
                activeVideo = video || null;
                lastWallTime = 0;
                lastVideoTime = video && isFinite(video.currentTime) ? video.currentTime : 0;
                return;
            }

            if (video !== activeVideo) {
                activeVideo = video;
                lastWallTime = now;
                lastVideoTime = video.currentTime;
                return;
            }

            var elapsed = lastWallTime ? (now - lastWallTime) / 1000 : 0;
            var advanced = video.currentTime - lastVideoTime;
            if (elapsed > 0 && elapsed <= 5 && advanced > 0.1 &&
                advanced <= elapsed * 2.5 + 0.5) {
                var seconds = questWatchSeconds() + Math.floor(Math.min(elapsed, advanced));
                setShopValue('quest_watch_seconds', seconds);
            }

            lastWallTime = now;
            lastVideoTime = video.currentTime;
        }

        Lampa.Listener.follow('full', recordMoviePage);
        Lampa.Listener.follow('player', playerEvent);
        window.lcu_shop_quest_timer = setInterval(trackPlayback, 1000);
    }

    function shopMenuItems() {
        var items = [
            { title: Lampa.Lang.translate('lcu_shop_claim_gift'), value: 'gift' },
            { title: Lampa.Lang.translate(shopValue('christmas_owned', false) ?
                (shopValue('christmas_enabled', true) ? 'lcu_shop_christmas_on' : 'lcu_shop_christmas_off') :
                'lcu_shop_buy_christmas'), value: 'buy:christmas' },
            { title: Lampa.Lang.translate(shopValue('gradient_owned', false) ?
                'lcu_shop_gradient_owned' : 'lcu_shop_buy_gradient'), value: 'buy:gradient' },
            { title: Lampa.Lang.translate(shopValue('ocean_theme_owned', false) ?
                (shopValue('ocean_theme_enabled', true) ? 'lcu_shop_theme_on' : 'lcu_shop_theme_off') :
                'lcu_shop_buy_ocean'), value: 'buy:ocean_theme' },
            { title: Lampa.Lang.translate(shopValue('sunset_theme_owned', false) ?
                (shopValue('sunset_theme_enabled', true) ? 'lcu_shop_theme_on' : 'lcu_shop_theme_off') :
                'lcu_shop_buy_sunset'), value: 'buy:sunset_theme' },
            { title: Lampa.Lang.translate(shopValue('ice_cream_theme_owned', false) ?
                (shopValue('ice_cream_theme_enabled', true) ? 'lcu_shop_theme_on' : 'lcu_shop_theme_off') :
                'lcu_shop_buy_ice_cream_theme'), value: 'buy:ice_cream_theme' },
            { title: Lampa.Lang.translate(shopValue('color_pack_owned', false) ?
                'lcu_shop_color_pack_owned' : 'lcu_shop_buy_color_pack'), value: 'buy:color_pack' }
        ];

        if (isShopAdmin()) {
            items.push({ title: Lampa.Lang.translate('lcu_shop_admin_title'), value: 'admin' });
        }
        return items;
    }

    function questMenuItems() {
        return [
            { title: questButtonText('watch_one_hour'), value: 'watch_one_hour' },
            { title: questButtonText('watch_four_hours'), value: 'watch_four_hours' },
            { title: questButtonText('watch_ten_hours'), value: 'watch_ten_hours' },
            { title: questButtonText('discover_movies'), value: 'discover_movies' },
            { title: questButtonText('discover_twenty_movies'), value: 'discover_twenty_movies' },
            { title: questButtonText('find_avengers'), value: 'find_avengers' }
        ];
    }

    function openAdminPanel() {
        if (!isShopAdmin() || !Lampa.Select || !Lampa.Select.show) return;
        Lampa.Select.show({
            title: Lampa.Lang.translate('lcu_shop_admin_title'),
            items: [
                { title: Lampa.Lang.translate('lcu_shop_admin_grant_candies'), value: 'candies' },
                { title: Lampa.Lang.translate('lcu_shop_admin_grant_ice_cream'), value: 'ice_cream' }
            ],
            onSelect: function (currency) {
                if (!currency || !currency.value || !isShopAdmin()) return;
                var currencyName = currency.value;
                var amounts = currencyName === 'candies' ? [10, 50, 100, 500, 1000, 10000] : [1, 5, 10, 50];
                Lampa.Select.show({
                    title: Lampa.Lang.translate(currencyName === 'candies' ?
                        'lcu_shop_admin_candy_amount' : 'lcu_shop_admin_ice_cream_amount'),
                    items: amounts.map(function (amount) {
                        return { title: String(amount), value: amount };
                    }),
                    onSelect: function (choice) {
                        if (!choice || choice.value === undefined) return;
                        grantAdminCurrency(currencyName, choice.value);
                    }
                });
            }
        });
    }

    function openCandyShop() {
        if (!window.Lampa || !Lampa.Select || !Lampa.Select.show) return;
        var title = Lampa.Lang.translate('lcu_shop') + ' · ' +
            Lampa.Lang.translate('lcu_shop_balance') + ': ' + candyBalance() + ' · ' +
            Lampa.Lang.translate('lcu_shop_ice_cream_balance') + ': ' + iceCreamBalance();
        Lampa.Select.show({
            title: title,
            items: shopMenuItems(),
            onSelect: function (selected) {
                if (!selected || !selected.value) return;
                var value = selected.value;
                if (value === 'gift') {
                    if (!claimGift()) {
                        var next = parseInt(shopValue('next_gift_at', 0), 10) || 0;
                        var minutes = Math.max(1, Math.ceil((next - Date.now()) / 60000));
                        showShopMessage(Lampa.Lang.translate('lcu_shop_gift_wait')
                            .replace('{minutes}', minutes));
                    }
                } else if (value.indexOf('buy:') === 0) {
                    var kind = value.slice(4);
                    var prices = {
                        christmas: 100,
                        gradient: 250,
                        ocean_theme: 75,
                        sunset_theme: 75,
                        ice_cream_theme: 3,
                        color_pack: 150
                    };
                    buyShopItem(kind, prices[kind], kind === 'ice_cream_theme' ? 'ice_cream' : 'candies');
                } else if (value === 'admin') {
                    openAdminPanel();
                    return;
                }
            }
        });
    }

    function openQuests() {
        if (!window.Lampa || !Lampa.Select || !Lampa.Select.show) return;
        Lampa.Select.show({
            title: Lampa.Lang.translate('lcu_shop_quests'),
            items: questMenuItems(),
            onSelect: function (selected) {
                if (!selected || !selected.value) return;
                var name = selected.value;
                if (name === 'find_avengers' && !shopValue('quest_find_avengers_claimed', false)) {
                    showShopMessage(Lampa.Lang.translate('lcu_shop_quest_find_avengers')
                        .replace('{reward}', questRewards.find_avengers));
                } else {
                    claimQuestReward(name);
                }
            }
        });
    }

    function registerShopMenu() {
        if (!window.Lampa || !Lampa.Head || typeof Lampa.Head.addIcon !== 'function') return;
        if (!shopMenuButton) {
            var icon = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M4 7h16l-1.5 14h-13L4 7Zm4-3a4 4 0 0 1 8 0v2h-2V4a2 2 0 0 0-4 0v2H8V4Z"/></svg>';
            shopMenuButton = Lampa.Head.addIcon(icon, openCandyShop);
            if (shopMenuButton && shopMenuButton.attr) {
                shopMenuButton.attr('title', Lampa.Lang.translate('lcu_shop'));
                shopMenuButton.attr('aria-label', Lampa.Lang.translate('lcu_shop'));
                shopMenuButton.addClass('lcu-shop-header-action');
            }
        }
        if (!questsMenuButton) {
            var questIcon = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M12 2 14.8 8l6.5.8-4.8 4.5 1.3 6.5L12 16.5l-5.8 3.3 1.3-6.5-4.8-4.5L9.2 8 12 2Zm0 4.5-1.4 3-3.3.4 2.4 2.3-.6 3.3 2.9-1.7 2.9 1.7-.6-3.3 2.4-2.3-3.3-.4-1.4-3Z"/></svg>';
            questsMenuButton = Lampa.Head.addIcon(questIcon, openQuests);
            if (questsMenuButton && questsMenuButton.attr) {
                questsMenuButton.attr('title', Lampa.Lang.translate('lcu_shop_quests'));
                questsMenuButton.attr('aria-label', Lampa.Lang.translate('lcu_shop_quests'));
                questsMenuButton.addClass('lcu-quests-header-action');
            }
        }
    }

    function buyShopItem(kind, price, currency) {
        currency = currency || 'candies';
        var ownedKey = kind + '_owned';
        var toggleable = kind === 'christmas' || kind === 'ocean_theme' ||
            kind === 'sunset_theme' || kind === 'ice_cream_theme';
        if (shopValue(ownedKey, false)) {
            if (toggleable) {
                var enabled = !shopValue(kind + '_enabled', true);
                if (enabled) {
                    ['christmas', 'ocean_theme', 'sunset_theme', 'ice_cream_theme'].forEach(function (theme) {
                        if (theme !== kind) setShopValue(theme + '_enabled', false);
                    });
                }
                setShopValue(kind + '_enabled', enabled);
                render();
                updateShopDisplay();
                showShopMessage(Lampa.Lang.translate(enabled ? 'lcu_shop_theme_on' : 'lcu_shop_theme_off'));
            } else {
                showShopMessage(Lampa.Lang.translate('lcu_shop_already_owned'));
            }
            return;
        }

        if (kind === 'color_pack' && !shopValue('gradient_owned', false)) {
            showShopMessage(Lampa.Lang.translate('lcu_shop_color_pack_requires_gradient'));
            return;
        }

        var balance = currency === 'ice_cream' ? iceCreamBalance() : candyBalance();
        if (balance < price) {
            showShopMessage(Lampa.Lang.translate(currency === 'ice_cream' ?
                'lcu_shop_need_ice_cream' : 'lcu_shop_need_candies')
                .replace('{count}', price - balance));
            return;
        }

        if (currency === 'ice_cream') setIceCreamBalance(balance - price);
        else setCandyBalance(balance - price);
        setShopValue(ownedKey, true);
        if (toggleable) {
            ['christmas', 'ocean_theme', 'sunset_theme', 'ice_cream_theme'].forEach(function (theme) {
                setShopValue(theme + '_enabled', theme === kind);
            });
        }
        updateShopDisplay();

        if (kind === 'gradient' || kind === 'color_pack') {
            window.location.reload();
            return;
        }

        render();
        showShopMessage(Lampa.Lang.translate(toggleable ? 'lcu_shop_theme_bought' : 'lcu_shop_christmas_bought'));
    }

    function claimGift() {
        var nextGift = parseInt(shopValue('next_gift_at', 0), 10) || 0;
        if (!nextGift || Date.now() < nextGift) return false;
        setCandyBalance(candyBalance() + 10);
        setShopValue('next_gift_at', Date.now() + 20 * 60 * 1000);
        var gift = document.getElementById('lcu-candy-gift');
        if (gift && gift.parentNode) gift.parentNode.removeChild(gift);
        showShopMessage(Lampa.Lang.translate('lcu_shop_gift_claimed'));
        return true;
    }

    function claimContentGift() {
        var gift = document.getElementById('lcu-content-candy-gift');
        if (!gift) return false;
        setCandyBalance(candyBalance() + 10);
        if (gift.parentNode) gift.parentNode.removeChild(gift);
        showShopMessage(Lampa.Lang.translate('lcu_shop_gift_claimed'));
        return true;
    }

    function giftCanShow() {
        return document.body &&
            !document.body.classList.contains('settings--open') &&
            !document.body.classList.contains('selectbox--open') &&
            !document.body.classList.contains('modal--open');
    }

    function spawnIceCreamGift(event) {
        if (event.type !== 'start' || window.lcu_ice_cream_gift_rolled) {
            if (event.type === 'end' || event.type === 'destroy') {
                window.lcu_ice_cream_gift_rolled = false;
            }
            return;
        }
        window.lcu_ice_cream_gift_rolled = true;
        if (Math.random() >= 0.1 || !document.body ||
            document.getElementById('lcu-ice-cream-gift')) return;

        var gift = document.createElement('button');
        gift.id = 'lcu-ice-cream-gift';
        gift.type = 'button';
        gift.className = 'lcu-gift-popup lcu-ice-cream-gift selector';
        gift.setAttribute('aria-label', Lampa.Lang.translate('lcu_shop_ice_cream_button'));
        gift.textContent = Lampa.Lang.translate('lcu_shop_ice_cream_button');
        gift.addEventListener('click', claimIceCreamGift);
        gift.addEventListener('keydown', function (keyEvent) {
            if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
                keyEvent.preventDefault();
                claimIceCreamGift();
            }
        });
        document.body.appendChild(gift);
    }

    function startGiftSystem() {
        if (window.lcu_shop_gift_started || !window.Lampa || !Lampa.Storage) return;
        window.lcu_shop_gift_started = true;
        var nextGift = parseInt(shopValue('next_gift_at', 0), 10) || 0;
        if (!nextGift) {
            nextGift = Date.now() + 20 * 60 * 1000;
            setShopValue('next_gift_at', nextGift);
        }

        if (!document.getElementById(shopStyleId)) {
            var style = document.createElement('style');
            style.id = shopStyleId;
            style.textContent = `
                .lcu-gift-popup {
                    position: fixed;
                    right: 2em;
                    bottom: 2em;
                    right: max(1.5em, env(safe-area-inset-right, 0px));
                    bottom: max(1.5em, env(safe-area-inset-bottom, 0px));
                    z-index: 999999;
                    padding: 0.8em 1.2em;
                    border: 2px solid rgba(255, 255, 255, 0.85);
                    border-radius: 1em;
                    background: linear-gradient(135deg, #df294f, #268b56);
                    color: #fff;
                    font-size: 1.25em;
                    font-weight: 700;
                    box-shadow: 0 0.35em 1.4em rgba(0, 0, 0, 0.45);
                    cursor: pointer;
                    user-select: none;
                }
                .lcu-ice-cream-gift {
                    bottom: 6em;
                    bottom: max(6em, calc(env(safe-area-inset-bottom, 0px) + 4.5em));
                    background: linear-gradient(135deg, #fff1c7, #8bd7f4);
                    color: #18304a;
                }
                .lcu-gift-popup:focus,
                .lcu-gift-popup:hover {
                    outline: 3px solid #fff;
                    outline-offset: 3px;
                    transform: scale(1.05);
                }
                .lcu-shop-toast {
                    position: fixed;
                    left: 50%;
                    bottom: max(2em, env(safe-area-inset-bottom, 0px));
                    z-index: 1000000;
                    max-width: 85vw;
                    padding: 0.8em 1.2em;
                    border: 1px solid rgba(255, 255, 255, 0.25);
                    border-radius: 0.8em;
                    background: #141a26;
                    color: #fff;
                    font-size: 1.1em;
                    text-align: center;
                    opacity: 0;
                    pointer-events: none;
                    transform: translate(-50%, 0.6em);
                    transition: opacity 0.2s ease, transform 0.2s ease;
                }
                .lcu-shop-toast--visible {
                    opacity: 1;
                    transform: translate(-50%, 0);
                }
                body.lcu-christmas-theme .background {
                    background-color: #092017 !important;
                }
                body.lcu-christmas-theme .menu,
                body.lcu-christmas-theme .settings__content,
                body.lcu-christmas-theme .selectbox__content,
                body.lcu-christmas-theme .modal__content {
                    border-color: #b83445 !important;
                }
                body.lcu-christmas-theme .menu__item.focus,
                body.lcu-christmas-theme .settings-param.focus,
                body.lcu-christmas-theme .selectbox-item.focus {
                    background: linear-gradient(110deg, #b83445, #176b48) !important;
                    color: #fff5d6 !important;
                }
                body.lcu-christmas-theme .card.focus .card__view::after {
                    border-color: #d8b85a !important;
                }
                body.lcu-christmas-theme::after {
                    content: '';
                    position: fixed;
                    top: 0;
                    right: 0;
                    bottom: 0;
                    left: 0;
                    z-index: 9990;
                    pointer-events: none;
                    opacity: 0.24;
                    background-image:
                        radial-gradient(2px 2px at 20% 30%, #fff 50%, transparent 60%),
                        radial-gradient(2px 2px at 70% 70%, #fff 50%, transparent 60%),
                        radial-gradient(1px 1px at 40% 80%, #fff 50%, transparent 60%),
                        radial-gradient(1px 1px at 85% 20%, #fff 50%, transparent 60%);
                    background-size: 180px 180px, 240px 240px, 130px 130px, 210px 210px;
                    animation: ${setting('low_performance', false) ?
                        'none' : 'lcu-christmas-snow 12s linear infinite'};
                }
                @keyframes lcu-christmas-snow {
                    from { background-position: 0 0, 0 0, 0 0, 0 0; }
                    to { background-position: 0 180px, 0 240px, 0 130px, 0 210px; }
                }
                @media (prefers-reduced-motion: reduce) {
                    body.lcu-christmas-theme::after { animation: none; }
                }
            `;
            (document.head || document.documentElement).appendChild(style);
        }

        function checkGift() {
            var due = parseInt(shopValue('next_gift_at', 0), 10) || 0;
            if (!due || Date.now() < due || !giftCanShow() ||
                document.getElementById('lcu-candy-gift') ||
                document.getElementById('lcu-content-candy-gift')) return;
            var gift = document.createElement('button');
            gift.id = 'lcu-candy-gift';
            gift.type = 'button';
            gift.className = 'lcu-gift-popup selector';
            gift.setAttribute('aria-label', Lampa.Lang.translate('lcu_shop_gift_button'));
            gift.textContent = Lampa.Lang.translate('lcu_shop_gift_button');
            gift.addEventListener('click', claimGift);
            gift.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    claimGift();
                }
            });
            document.body.appendChild(gift);
        }

        function spawnContentGift(event) {
            if (event.type !== 'complite' || !event.data || !event.data.movie ||
                !event.body || !giftCanShow() ||
                document.getElementById('lcu-candy-gift') ||
                document.getElementById('lcu-content-candy-gift')) return;

            var mediaType = event.data.movie.media_type || event.data.movie.type;
            if (mediaType && ['movie', 'tv', 'serial'].indexOf(mediaType) === -1) return;
            if (Math.random() >= 0.4) return;

            var gift = document.createElement('button');
            gift.id = 'lcu-content-candy-gift';
            gift.type = 'button';
            gift.className = 'lcu-gift-popup selector';
            gift.setAttribute('aria-label', Lampa.Lang.translate('lcu_shop_gift_button'));
            gift.textContent = Lampa.Lang.translate('lcu_shop_gift_button');
            gift.addEventListener('click', claimContentGift);
            gift.addEventListener('keydown', function (keyEvent) {
                if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
                    keyEvent.preventDefault();
                    claimContentGift();
                }
            });
            document.body.appendChild(gift);
        }

        checkGift();
        window.lcu_shop_gift_timer = setInterval(checkGift, 1000);
        if (!window.lcu_content_gift_listener && Lampa.Listener && Lampa.Listener.follow) {
            window.lcu_content_gift_listener = true;
            Lampa.Listener.follow('full', spawnContentGift);
        }
        if (!window.lcu_ice_cream_gift_listener && Lampa.Listener && Lampa.Listener.follow) {
            window.lcu_ice_cream_gift_listener = true;
            Lampa.Listener.follow('player', spawnIceCreamGift);
        }
    }

    function colorOptions() {
        var options = {};
        for (var name in palettes) {
            if (Object.prototype.hasOwnProperty.call(palettes, name) && name !== 'rainbow') {
                options[name] = Lampa.Lang.translate('lcu_' + name);
            }
        }
        return appendRainbowOption(options);
    }

    function appendRainbowOption(options) {
        delete options.rainbow;
        options.rainbow = Lampa.Lang.translate('lcu_rainbow');
        return options;
    }

    function colorOptionsWith(key, labelKey) {
        var options = {};
        options[key] = Lampa.Lang.translate(labelKey);
        for (var name in palettes) {
            if (Object.prototype.hasOwnProperty.call(palettes, name) && name !== 'rainbow') {
                options[name] = Lampa.Lang.translate('lcu_' + name);
            }
        }
        return appendRainbowOption(options);
    }

    function textColorOptions() {
        var options = colorOptionsWith('auto', 'lcu_auto_contrast');
        options.light = Lampa.Lang.translate('lcu_white');
        options.dark = Lampa.Lang.translate('lcu_dark');
        options.accent = Lampa.Lang.translate('lcu_selected_color');
        return appendRainbowOption(options);
    }

    function optionPreviewColor(name, value) {
        if (value === 'rainbow') return configuredGradient();
        if (name === 'background' && backgrounds[value]) return backgrounds[value].panel;
        if (palettes[value]) return palettes[value].accent;
        if (backgrounds[value]) return backgrounds[value].panel;
        if (name === 'menu_text_color') {
            var menuMode = setting('menu_background', 'surface');
            if (value === 'light') return '#f4f7fb';
            if (value === 'dark') return '#10141b';
            if (value === 'accent') return (palettes[setting('menu_color', 'blue')] || palettes.blue).ink;
            if (value === 'auto') {
                if (menuMode === 'custom') return (palettes[setting('menu_color', 'blue')] || palettes.blue).ink;
                if (menuMode === 'accent') return (palettes[setting('accent', 'mint')] || palettes.mint).ink;
                return '#f4f7fb';
            }
        }
        if (name === 'header_text_color') {
            if (value === 'light') return '#f4f7fb';
            if (value === 'dark') return '#10141b';
            if (value === 'accent' || (value === 'auto' && setting('header', 'clear') === 'solid')) {
                return (palettes[setting('header_color', 'blue')] || palettes.blue).ink;
            }
            if (value === 'auto') return '#f4f7fb';
        }
        if (name === 'menu_background') {
            if (value === 'theme') {
                return (backgrounds[setting('background', 'midnight')] || backgrounds.midnight).panel;
            }
            if (value === 'accent') return (palettes[setting('accent', 'mint')] || palettes.mint).accent;
            if (value === 'custom') {
                var customMenuColor = palettes[setting('menu_color', 'blue')] || palettes.blue;
                var customMenuOpacity = menuOpacities[setting('menu_opacity', 'opaque')] || menuOpacities.opaque;
                return rgba(customMenuColor.accent, customMenuOpacity);
            }
            if (value === 'surface') {
                var surfaceLevel = surfaceOpacity[setting('surface', 'clear')];
                if (!surfaceLevel) return 'transparent';
                var selectedSurfaceColor = palettes[setting('surface_color', 'theme')];
                if (selectedSurfaceColor) return rgba(selectedSurfaceColor.accent, surfaceLevel);
                var selectedBackground = backgrounds[setting('background', 'midnight')] || backgrounds.midnight;
                return 'rgba(' + selectedBackground.rgb + ', ' + surfaceLevel + ')';
            }
            if (value === 'transparent') return 'transparent';
        }
        if (name === 'surface_color' && value === 'theme') {
            return (backgrounds[setting('background', 'midnight')] || backgrounds.midnight).panel;
        }
        if (name === 'focus_color' && value === 'accent') {
            return (palettes[setting('accent', 'mint')] || palettes.mint).accent;
        }
        if ((name === 'row_title_color' || name === 'card_title_color' || name === 'divider_color') &&
            value === 'default') {
            return name === 'divider_color' ? 'rgba(207, 224, 240, 0.14)' : '#f4f7fb';
        }
        if (name === 'badge_color' && value === 'accent') {
            return (palettes[setting('accent', 'mint')] || palettes.mint).accent;
        }
        if (name === 'surface' && value === 'clear') return 'transparent';
        return '';
    }

    function installColorPickerPreviews() {
        if (!Lampa.Select || !Lampa.Select.show || window.lcu_color_picker_wrapped) return;
        window.lcu_color_picker_wrapped = true;
        document.addEventListener('keydown', function () {
            var focused = document.querySelector('.settings-param.focus[data-name^="lcu_"]');
            var name = focused && focused.getAttribute('data-name').slice(4);
            activeColorSetting = colorSettingNames[name] ? name : '';
        }, true);
        document.addEventListener('pointerdown', function (event) {
            var row = event.target.closest && event.target.closest('.settings-param[data-name^="lcu_"]');
            var name = row && row.getAttribute('data-name').slice(4);
            activeColorSetting = colorSettingNames[name] ? name : '';
        }, true);
        var show = Lampa.Select.show;
        Lampa.Select.show = function (options) {
            var focused = document.querySelector('.settings-param.focus[data-name^="lcu_"]');
            var focusedName = focused && focused.getAttribute('data-name').slice(4);
            var colorSetting = activeColorSetting ||
                (colorSettingNames[focusedName] ? focusedName : '');
            activeColorSetting = '';
            if (colorSetting && options && options.items && Lampa.Template && Lampa.Template.get) {
                options.items.forEach(function (item) {
                    var color = optionPreviewColor(colorSetting, item.value);
                    if (!color) return;
                    var html = Lampa.Template.get('selectbox_item', item);
                    var title = html && html.find && html.find('.selectbox-item__title');
                    if (!title || !title.length) return;
                    var swatch = document.createElement('span');
                    swatch.className = 'lcu-color-option-preview';
                    if (item.value === 'rainbow') {
                        swatch.classList.add('lcu-color-option-preview--rainbow');
                        swatch.style.setProperty('background-color', 'transparent', 'important');
                        swatch.style.setProperty('background-image', color, 'important');
                    } else {
                        swatch.style.setProperty('background-color', color, 'important');
                        swatch.style.setProperty('background-image', 'none', 'important');
                    }
                    swatch.setAttribute('aria-hidden', 'true');
                    title.prepend(swatch);
                    item.html = html;
                });

                var row = document.querySelector(
                    '.settings-param[data-name="lcu_' + colorSetting + '"]'
                );
                var clearPreview = function () {
                    if (row) row.style.removeProperty('--lcu-preview-color');
                };
                var onFocus = options.onFocus;
                var onSelect = options.onSelect;
                var onBack = options.onBack;

                options.onFocus = function (item) {
                    var color = item && optionPreviewColor(colorSetting, item.value);
                    if (row && color) row.style.setProperty('--lcu-preview-color', color);
                    if (onFocus) return onFocus.apply(this, arguments);
                };
                options.onSelect = function () {
                    clearPreview();
                    if (onSelect) return onSelect.apply(this, arguments);
                };
                options.onBack = function () {
                    clearPreview();
                    if (onBack) return onBack.apply(this, arguments);
                };
            }
            activeColorSetting = '';
            return show.apply(this, arguments);
        };
    }

    function rgba(hex, opacity) {
        var value = hex.replace('#', '');
        return 'rgba(' + parseInt(value.substr(0, 2), 16) + ', ' +
            parseInt(value.substr(2, 2), 16) + ', ' +
            parseInt(value.substr(4, 2), 16) + ', ' + opacity + ')';
    }

    function applyPosterQuality() {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.set) {
            var quality = setting('low_performance', false) ? posterSizes.standard :
                (posterSizes[setting('poster_quality', 'high')] || posterSizes.high);
            if (!Lampa.Storage.field || Lampa.Storage.field('poster_size') !== quality) {
                Lampa.Storage.set('poster_size', quality);
            }
        }
    }

    function applyCardQuality() {
        if (window.Lampa && Lampa.Storage && Lampa.Storage.set) {
            var enabled = !setting('low_performance', false) && !!setting('show_source_quality', true);
            if (!Lampa.Storage.field || Lampa.Storage.field('card_quality') !== enabled) {
                Lampa.Storage.set('card_quality', enabled);
            }
        }
    }

    function apply4kPreference() {
        if (!window.Lampa || !Lampa.Storage || !Lampa.Storage.field || !Lampa.Storage.set) return;
        var previousKey = 'lcu_video_quality_before_4k';
        var previousQuality = Lampa.Storage.field(previousKey);
        if (setting('prefer_4k', false)) {
            if (previousQuality === undefined || previousQuality === null || previousQuality === '') {
                previousQuality = Lampa.Storage.field('video_quality_default');
                if (previousQuality === undefined || previousQuality === null || previousQuality === '') {
                    previousQuality = '1080';
                }
                Lampa.Storage.set(previousKey, previousQuality);
            }
            Lampa.Storage.set('video_quality_default', '2160');
        } else if (previousQuality !== undefined && previousQuality !== null && previousQuality !== '') {
            Lampa.Storage.set('video_quality_default', previousQuality);
            Lampa.Storage.set(previousKey, '');
        }
    }

    function buildCss() {
        var rainbowGradient = configuredGradient();
        var palette = palettes[setting('accent', 'mint')] || palettes.mint;
        var background = backgrounds[setting('background', 'midnight')] || backgrounds.midnight;
        var size = sizes[setting('size', 'normal')] || sizes.normal;
        var menu = menuDensities[setting('menu', 'balanced')] || menuDensities.balanced;
        var cardWidth = cardSizes[setting('card_size', 'standard')] || cardSizes.standard;
        var opacity = surfaceOpacity[setting('surface', 'clear')];
        if (opacity === undefined) opacity = surfaceOpacity.clear;
        var surfaceColorChoice = setting('surface_color', 'theme');
        var surfaceColor = palettes[surfaceColorChoice];
        var surfaceRgb = surfaceColor ?
            parseInt(surfaceColor.accent.substr(1, 2), 16) + ', ' +
            parseInt(surfaceColor.accent.substr(3, 2), 16) + ', ' +
            parseInt(surfaceColor.accent.substr(5, 2), 16) : background.rgb;
        var surface = opacity ? 'rgba(' + surfaceRgb + ', ' + opacity + ')' : 'transparent';
        var menuBackgroundMode = setting('menu_background', 'surface');
        var menuColor = palettes[setting('menu_color', 'blue')] || palettes.blue;
        var menuOpacity = menuOpacities[setting('menu_opacity', 'opaque')] || menuOpacities.opaque;
        var dividerColorChoice = setting('divider_color', 'default');
        var dividerColor = palettes[dividerColorChoice];
        var line = dividerColor ? rgba(dividerColor.accent, 0.38) : 'rgba(207, 224, 240, 0.14)';
        var focusColorChoice = setting('focus_color', 'accent');
        var focusColor = focusColorChoice === 'accent' ? palette : palettes[focusColorChoice] || palette;
        var rowTitleChoice = setting('row_title_color', 'default');
        var rowTitleColor = palettes[rowTitleChoice] ? palettes[rowTitleChoice].accent : '#f4f7fb';
        var cardTitleChoice = setting('card_title_color', 'default');
        var cardTitleColor = palettes[cardTitleChoice] ? palettes[cardTitleChoice].accent : '#f4f7fb';
        var badgeColorChoice = setting('badge_color', 'accent');
        var badgeColor = badgeColorChoice === 'accent' ? palette : palettes[badgeColorChoice] || palette;
        var menuSurface = menuBackgroundMode === 'theme' ? background.panel :
            menuBackgroundMode === 'accent' ? palette.accent :
                menuBackgroundMode === 'custom' ? rgba(menuColor.accent, menuOpacity) :
                menuBackgroundMode === 'transparent' ? 'transparent' : surface;
        var menuTextMode = setting('menu_text_color', 'auto');
        var menuTextColor = palettes[menuTextMode] ? palettes[menuTextMode].accent :
            menuTextMode === 'dark' ? '#10141b' :
            menuTextMode === 'accent' || (menuTextMode === 'auto' && menuBackgroundMode === 'custom') ?
                menuColor.ink :
                menuTextMode === 'auto' && menuBackgroundMode === 'accent' ? palette.ink : '#f4f7fb';
        var menuLineMode = setting('menu_line', 'subtle');
        var menuLineColor = palettes[setting('menu_line_color', 'cyan')] || palettes.cyan;
        var menuBorder = menuLineMode === 'accent' ? menuLineColor.accent :
            menuLineMode === 'subtle' ? line : 'transparent';
        var menuFocusColor = palettes[setting('menu_focus_color', 'mint')] || palettes.mint;
        var menuWidth = menuWidths[setting('menu_width', 'standard')] || menuWidths.standard;
        var menuIconSize = menuIconSizes[setting('menu_icon_size', 'standard')] || menuIconSizes.standard;
        var menuShadow = menuShadows[setting('menu_shadow', 'soft')] || menuShadows.soft;
        var headerColor = palettes[setting('header_color', 'blue')] || palettes.blue;
        var headerOpacity = headerOpacities[setting('header_opacity', 'opaque')] || headerOpacities.opaque;
        var headerTextMode = setting('header_text_color', 'auto');
        var headerTextColor = palettes[headerTextMode] ? palettes[headerTextMode].accent :
            headerTextMode === 'dark' ? '#10141b' :
            headerTextMode === 'accent' ||
                (headerTextMode === 'auto' && setting('header', 'clear') === 'solid') ?
                headerColor.ink : '#f4f7fb';
        var headerLineColor = palettes[setting('header_line_color', 'cyan')] || palettes.cyan;
        var headerHeight = headerHeights[setting('header_height', 'standard')] || headerHeights.standard;
        var headerActions = setting('header_actions', 'subtle');
        var cornerColor = palettes[setting('corner_color', 'mint')] || palettes.mint;
        var cornerWidth = cornerWidths[setting('corner_width', 'standard')] || cornerWidths.standard;
        var shapeKey = setting('shape', setting('rounded', true) ? 'soft' : 'square');
        var shape = shapes[shapeKey] || shapes.soft;
        var menuLook = setting('menu_look', 'pill');
        var rainbowStyles = '';
        var lowPerformanceStyles = setting('low_performance', false) ? `
            .menu,
            .head,
            .settings__content,
            .selectbox__content,
            .modal__content,
            .card__view,
            .settings-param,
            .menu__item,
            .lcu-gift-popup,
            .lcu-shop-toast {
                box-shadow: none !important;
                filter: none !important;
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
                transition: none !important;
            }
            .card.focus .card__view::after,
            .card.hover .card__view::after,
            body.lcu-christmas-theme::after {
                animation: none !important;
            }
        ` : '';
        var shopThemeStyles = `
            body.lcu-ocean-theme .background { background-color: #071b2a !important; }
            body.lcu-ocean-theme .menu,
            body.lcu-ocean-theme .head,
            body.lcu-ocean-theme .settings__content,
            body.lcu-ocean-theme .selectbox__content,
            body.lcu-ocean-theme .modal__content {
                border-color: #31c8df !important;
            }
            body.lcu-ocean-theme .menu__item.focus,
            body.lcu-ocean-theme .settings-param.focus,
            body.lcu-ocean-theme .selectbox-item.focus {
                background: linear-gradient(110deg, #087ca0, #19b9ba) !important;
                color: #f0ffff !important;
            }
            body.lcu-ocean-theme .card.focus .card__view::after { border-color: #31c8df !important; }
            body.lcu-sunset-theme .background { background-color: #24101d !important; }
            body.lcu-sunset-theme .menu,
            body.lcu-sunset-theme .head,
            body.lcu-sunset-theme .settings__content,
            body.lcu-sunset-theme .selectbox__content,
            body.lcu-sunset-theme .modal__content {
                border-color: #ff9e62 !important;
            }
            body.lcu-sunset-theme .menu__item.focus,
            body.lcu-sunset-theme .settings-param.focus,
            body.lcu-sunset-theme .selectbox-item.focus {
                background: linear-gradient(110deg, #bd3f67, #ef8749) !important;
                color: #fff8ee !important;
            }
            body.lcu-sunset-theme .card.focus .card__view::after { border-color: #ff9e62 !important; }
            body.lcu-ice-cream-theme .background { background-color: #192334 !important; }
            body.lcu-ice-cream-theme .menu,
            body.lcu-ice-cream-theme .head,
            body.lcu-ice-cream-theme .settings__content,
            body.lcu-ice-cream-theme .selectbox__content,
            body.lcu-ice-cream-theme .modal__content {
                border-color: #f3b7db !important;
            }
            body.lcu-ice-cream-theme .menu__item.focus,
            body.lcu-ice-cream-theme .settings-param.focus,
            body.lcu-ice-cream-theme .selectbox-item.focus {
                background: linear-gradient(110deg, #ea9ac8, #8bd7f4) !important;
                color: #192334 !important;
            }
            body.lcu-ice-cream-theme .card.focus .card__view::after { border-color: #f3b7db !important; }
        `;
        var rainbowShimmerSelectors = [];

        if (setting('accent', 'mint') === 'rainbow' ||
            setting('focus_color', 'accent') === 'rainbow') {
            rainbowShimmerSelectors.push(
                '.settings-param.focus',
                '.selectbox-item.focus',
                '.selectbox__item.focus',
                '.button.focus',
                '.full-start__button.focus',
                '.modal__button.focus'
            );
            rainbowStyles += `
                .settings-param.focus,
                .selectbox-item.focus,
                .selectbox__item.focus,
                .button.focus,
                .full-start__button.focus,
                .modal__button.focus {
                    background: ${rainbowGradient} !important;
                    color: #17101c !important;
                }

                .settings-param.focus *,
                .selectbox-item.focus *,
                .selectbox__item.focus *,
                .button.focus *,
                .full-start__button.focus *,
                .modal__button.focus * {
                    color: #17101c !important;
                }
            `;
        }
        if (setting('menu_focus_color', 'mint') === 'rainbow') {
            rainbowShimmerSelectors.push('.menu__item.focus');
            rainbowStyles += `
                .menu__item.focus {
                    background: ${rainbowGradient} !important;
                    color: #17101c !important;
                }
            `;
        }
        if (setting('menu_background', 'surface') === 'custom' &&
            setting('menu_color', 'blue') === 'rainbow') {
            rainbowShimmerSelectors.push('.menu');
            rainbowStyles += `.menu { background: ${rainbowGradient} !important; }`;
        }
        if (setting('header_color', 'blue') === 'rainbow') {
            rainbowShimmerSelectors.push('.head');
            rainbowStyles += `.head { background: ${rainbowGradient} !important; }`;
        }
        if (setting('menu_text_color', 'auto') === 'rainbow') {
            rainbowShimmerSelectors.push('.menu__text', '.menu__ico');
            rainbowStyles += `
                .menu__text, .menu__ico {
                    background: ${rainbowGradient};
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent !important;
                }
            `;
        }
        if (setting('header_text_color', 'auto') === 'rainbow') {
            rainbowShimmerSelectors.push('.head__title', '.head__action');
            rainbowStyles += `
                .head__title, .head__action {
                    background: ${rainbowGradient};
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent !important;
                }
            `;
        }
        if (setting('divider_color', 'default') === 'rainbow') {
            rainbowStyles += `
                .settings-param,
                .items-line__head,
                .menu__split,
                .head {
                    border-image: ${rainbowGradient} 1 !important;
                }
            `;
        }
        if (setting('menu_background', 'surface') === 'accent' &&
            setting('accent', 'mint') === 'rainbow') {
            rainbowShimmerSelectors.push('.menu');
            rainbowStyles += `.menu { background: ${rainbowGradient} !important; }`;
        }
        if (setting('corner_color', 'mint') === 'rainbow') {
            rainbowStyles += `
                .card.focus .card__view::after,
                .card.hover .card__view::after,
                .torrent-item.focus::after {
                    border-color: transparent !important;
                    border-image: ${rainbowGradient} 1 !important;
                }
            `;
        }
        if (setting('row_title_color', 'default') === 'rainbow' ||
            setting('card_title_color', 'default') === 'rainbow') {
            var rainbowTextSelectors = [];
            if (setting('row_title_color', 'default') === 'rainbow') {
                rainbowTextSelectors.push('.items-line__title');
                rainbowShimmerSelectors.push('.items-line__title');
            }
            if (setting('card_title_color', 'default') === 'rainbow') {
                rainbowTextSelectors.push('.card__title, .card__title .original, .card__title .name');
                rainbowShimmerSelectors.push('.card__title', '.card__title .original', '.card__title .name');
            }
            rainbowStyles += `
                ${rainbowTextSelectors.join(', ')} {
                    background: ${rainbowGradient};
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent !important;
                }
            `;
        }
        if (setting('badge_color', 'accent') === 'rainbow' ||
            (setting('badge_color', 'accent') === 'accent' &&
                setting('accent', 'mint') === 'rainbow')) {
            rainbowShimmerSelectors.push('.card__quality');
            rainbowStyles += `
                .card__quality {
                    background: ${rainbowGradient} !important;
                    color: #17101c !important;
                }

                .card__quality > div {
                    color: #17101c !important;
                }
            `;
        }
        if (setting('header_line_color', 'cyan') === 'rainbow') {
            rainbowStyles += `.head { border-image: ${rainbowGradient} 1 !important; }`;
        }
        if (setting('menu_line_color', 'cyan') === 'rainbow') {
            rainbowStyles += `.menu { border-image: ${rainbowGradient} 1 !important; }`;
        }
        for (var rainbowSetting in colorSettingNames) {
            if (Object.prototype.hasOwnProperty.call(colorSettingNames, rainbowSetting) &&
                setting(rainbowSetting, colorSettingDefaults[rainbowSetting]) === 'rainbow') {
                rainbowShimmerSelectors.push(
                    'body.settings--open .settings__content .settings-param[data-name="lcu_' +
                    rainbowSetting + '"] .settings-param__value::before'
                );
            }
        }
        if (rainbowShimmerSelectors.length) {
            rainbowStyles += `
                ${rainbowShimmerSelectors.join(',\n')} {
                    background-size: 300% 100% !important;
                    animation: ${rainbowAnimationEnabled() ?
                        'lcu-rainbow-shimmer 3s ease-in-out infinite' : 'none'};
                }

                @media (prefers-reduced-motion: reduce) {
                    ${rainbowShimmerSelectors.join(',\n')} {
                        animation: none;
                    }
                }
            `;
        }
        var focusStyles = setting('focus', true) ? `
            .selector.focus:not(.card):not(.menu__item),
            .settings-param.focus,
            .settings-folder.focus,
            .selectbox-item.focus,
            .selectbox__item.focus,
            .button.focus,
            .full-start__button.focus,
            .modal__button.focus,
            .head__action.focus,
            .head__action.hover,
            .search__mic.focus,
            .search-history-key.focus,
            .search-history-list.focus,
            .search-source.focus,
            .simple-keyboard .hg-button.focus,
            .torrent-item.focus,
            .torrent-file.focus,
            .torrent-serial.focus,
            .menu-edit-list__move.focus,
            .menu-edit-list__toggle.focus {
                background-color: ${focusColor.accent} !important;
                color: ${focusColor.ink} !important;
            }

            .settings-param.focus *,
            .selectbox-item.focus *,
            .selectbox__item.focus *,
            .button.focus svg,
            .full-start__button.focus svg,
            .modal__button.focus svg,
            .head__action.focus svg,
            .search__mic.focus svg,
            .search-history-list.focus svg {
                color: ${focusColor.ink} !important;
                fill: currentColor;
            }
        ` : '';
        var menuStyles = setting('focus', true) ? (menuLook === 'rail' ? `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: transparent !important;
                color: ${menuFocusColor.accent} !important;
                border-left: 0.28em solid ${menuFocusColor.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${menuFocusColor.accent} !important;
            }
        ` : menuLook === 'soft' ? `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: ${background.soft} !important;
                color: ${menuFocusColor.accent} !important;
                border-left: 0.28em solid ${menuFocusColor.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${menuFocusColor.accent} !important;
            }
        ` : `
            .menu__item.focus,
            .menu__item.traverse,
            .menu__item.hover {
                background-color: ${menuFocusColor.accent} !important;
                color: ${menuFocusColor.ink} !important;
                border-left: 0.28em solid ${menuFocusColor.accent};
            }

            .menu__item.focus .menu__ico,
            .menu__item.traverse .menu__ico,
            .menu__item.hover .menu__ico {
                color: ${menuFocusColor.ink} !important;
            }
        `) : '';
        var headerStyle = setting('header', 'clear');
        var headerActionsStyle = headerActions === 'chips' ? `
            .head__action {
                background-color: ${rgba(headerColor.accent, headerOpacity)} !important;
                border-radius: ${shape.control};
            }
        ` : headerActions === 'plain' ? `
            .head__action {
                background-color: transparent !important;
                border-radius: 0;
            }
        ` : '';
        var headerStyles = (headerStyle === 'solid' ? `
            .head {
                background-color: ${rgba(headerColor.accent, headerOpacity)} !important;
                border-bottom: 1px solid ${headerLineColor.accent};
            }
        ` : headerStyle === 'line' ? `
            .head {
                background-color: ${surface} !important;
                border-bottom: 1px solid ${headerLineColor.accent};
            }
        ` : `
            .head {
                background-color: transparent !important;
                border-bottom: 1px solid transparent;
            }
        `) + headerActionsStyle;
        var posterBackdropStyles = setting('poster_backdrop', false) &&
            !setting('low_performance', false) ? '' : `
            .background__one,
            .background__two,
            .background__fade {
                display: none !important;
            }
        `;
        var cardInfoStyles = setting('card_info', true) ? '' : `
            .card__age,
            .card__vote {
                display: none !important;
            }
        `;
        var titleColorStyles = `
            .items-line__title {
                color: ${rowTitleColor};
            }

            .card__title,
            .card__title .original,
            .card__title .name {
                color: ${cardTitleColor};
            }
        `;
        var settingsStyles = `
            body.settings--open .settings__content,
            body.settings--open .settings-input__content,
            body.settings--open .selectbox,
            body.settings--open .selectbox__content,
            body.settings--open .modal,
            body.settings--open .modal__content,
            body.settings--open .modal__body {
                background-color: ${background.panel} !important;
                color: #f4f7fb;
            }

            body.settings--open .settings__content .settings-param,
            body.settings--open .settings__content .settings-folder,
            body.settings--open .settings__content .settings-param-title,
            body.settings--open .settings__content .settings-param-text,
            body.settings--open .settings__content .settings-param__label,
            body.settings--open .settings-input__bar,
            body.settings--open .settings-input__keypad .hg-button,
            body.settings--open .selectbox-item,
            body.settings--open .selectbox__item,
            body.settings--open .modal__button,
            body.settings--open .button {
                background-color: ${background.soft} !important;
                color: #f4f7fb;
            }

            body.settings--open .settings__content {
                overflow: hidden;
            }

            body.settings--open .settings__body {
                min-height: 0;
            }

            body.settings--open .settings-param__descr,
            body.settings--open .selectbox-item__subtitle {
                color: #d0d8e2;
            }

            body.settings--open .settings-input__bar,
            body.settings--open .settings-input__content input,
            body.settings--open .settings-input__content textarea {
                border: 1px solid ${line};
                color: #f4f7fb;
            }

            body.selectbox--open .selectbox__content {
                max-height: 100vh;
                overflow: hidden;
            }

            body.selectbox--open .selectbox__body {
                min-height: 0;
            }

            @media screen and (max-width: 480px) {
                body.selectbox--open .selectbox__body {
                    max-height: calc(88vh - 4em) !important;
                }
            }
        `;
        var settingsPreviewSwatches = [];
        var settingsPreviewSelectors = [];
        for (var colorSetting in colorSettingNames) {
            if (!Object.prototype.hasOwnProperty.call(colorSettingNames, colorSetting)) continue;
            var preview = optionPreviewColor(colorSetting,
                setting(colorSetting, colorSettingDefaults[colorSetting]));
            if (!preview) continue;
            var selector = 'body.settings--open .settings__content .settings-param[data-name="lcu_' +
                colorSetting + '"] .settings-param__value::before';
            settingsPreviewSwatches.push(
                selector + ' { background: var(--lcu-preview-color, ' + preview + '); }'
            );
            settingsPreviewSelectors.push(selector);
        }
        var settingsPreviewStyles = `
            ${settingsPreviewSwatches.join('\n')}

            ${settingsPreviewSelectors.join(',\n')} {
                content: '';
                display: inline-block;
                width: 1em;
                height: 1em;
                margin-right: 0.55em;
                border: 1px solid rgba(255, 255, 255, 0.58);
                border-radius: ${shape.control};
                vertical-align: middle;
                box-sizing: border-box;
            }

            .lcu-color-option-preview {
                display: inline-block;
                width: 0.9em;
                height: 0.9em;
                flex: 0 0 0.9em;
                margin-right: 0.55em;
                border: 1px solid rgba(255, 255, 255, 0.58);
                border-radius: ${shape.control};
                vertical-align: middle;
                box-sizing: border-box;
                background-image: none !important;
            }

            .lcu-color-option-preview--rainbow {
                background-size: 300% 100% !important;
                animation: ${rainbowAnimationEnabled() ?
                    'lcu-rainbow-shimmer 3s ease-in-out infinite' : 'none'};
            }

            @keyframes lcu-rainbow-shimmer {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
            }

            @media (prefers-reduced-motion: reduce) {
                .lcu-color-option-preview--rainbow {
                    animation: none;
                }
            }
        `;
        var playerStyles = setting('player', true) ? `
            .player-panel__body {
                background-color: ${surface};
                border: 1px solid ${line};
                border-radius: ${shape.control};
            }

            .player-panel__box-buttons {
                background-color: ${surface};
            }

            .player-panel__timeline {
                background-color: ${surface};
            }

            .player-panel__position,
            .player-panel__position > div::after {
                background-color: ${palette.accent};
            }

            .player-panel .button.focus,
            .player-panel__playpause:not(.focus) {
                background-color: ${palette.accent};
                color: ${palette.ink};
            }
        ` : '';

        return `
            body {
                background-color: transparent !important;
                color: #f4f7fb;
                font-size: ${size} !important;
            }

            html {
                background-color: transparent !important;
            }

            .background {
                background-color: ${background.bg};
            }

            ${posterBackdropStyles}

            .head,
            .selectbox,
            .selectbox__content,
            .modal,
            .modal__content,
            .modal__body,
            .search__bar,
            .torrent-item,
            .torrent-file,
            .torrent-serial,
            .menu-edit-list__item {
                background-color: ${surface} !important;
            }

            .menu {
                background-color: ${menuSurface} !important;
                width: ${menuWidth};
                border-right: 1px solid ${menuBorder};
                box-shadow: ${menuShadow};
            }

            .settings__content,
            .settings-input__content {
                background-color: ${background.panel} !important;
                border-left: 1px solid ${line};
            }

            .settings__content,
            .settings-input__content,
            .selectbox__content,
            .modal__content {
                border-radius: 0;
            }

            .head {
                border-bottom: 1px solid ${line};
                color: ${headerTextColor};
                font-size: ${headerHeight};
            }

            .head__title {
                color: ${headerTextColor};
            }

            .head__action {
                color: ${headerTextColor};
            }

            .head__title,
            .settings__title,
            .settings-param__name,
            .settings-param__value,
            .selectbox__title,
            .selectbox-item__title,
            .modal__title,
            .full-start__title,
            .torrent-item__title,
            .torrent-file__title,
            .torrent-serial__title {
                color: #f4f7fb;
            }

            .menu__text,
            .menu__ico {
                color: ${menuTextColor};
            }

            .menu__ico {
                font-size: ${menuIconSize};
            }

            .menu__item {
                border-bottom: ${setting('menu_dividers', false) ? '1px solid ' + line : '0'};
            }

            .items-line__head {
                border-bottom: 1px solid ${line};
                padding-bottom: 0.55em;
            }

            .items-line__title {
                font-size: 1.7em;
                font-weight: 600;
                letter-spacing: 0.02em;
            }

            .items-line__more,
            .navigation-tabs {
                background-color: ${surface} !important;
                border-radius: ${shape.control};
            }

            .menu__split {
                border-color: ${line};
            }

            .menu__item {
                padding-top: ${menu.padding};
                padding-bottom: ${menu.padding};
                border-radius: ${shape.control};
                border-left: 0.28em solid transparent;
                margin-top: 0.14em;
            }

            .menu__text {
                font-size: ${menu.text};
            }

            .settings-param,
            .selectbox-item,
            .selectbox__item,
            .modal__button,
            .torrent-item,
            .torrent-file,
            .torrent-serial,
            .search__bar {
                border-radius: ${shape.control};
            }

            .card__view,
            .card__img,
            .full-start__img {
                border-radius: ${shape.card};
                background-color: transparent;
            }

            .card:not(.card--wide):not(.card--collection) {
                width: ${cardWidth};
            }

            .card.focus .card__view::after,
            .card.hover .card__view::after,
            .torrent-item.focus::after {
                border: ${cornerWidth} solid ${cornerColor.accent};
                border-radius: ${shape.focus};
            }

            .card__title {
                color: ${cardTitleColor};
            }

            .card__quality {
                z-index: 3;
                padding: 0.35em 0.65em;
                border: 1px solid ${badgeColor.accent};
                border-radius: ${shape.control};
                background-color: ${badgeColor.accent} !important;
                color: ${badgeColor.ink} !important;
                font-size: 0.85em;
                font-weight: 700;
                box-shadow: 0 0.15em 0.6em rgba(0, 0, 0, 0.4);
            }

            .card__quality > div {
                color: ${badgeColor.ink} !important;
            }

            .card__age,
            .full-start__title-original,
            .full-start__descr,
            .settings-param__descr,
            .selectbox-item__subtitle,
            .torrent-item__details {
                color: #aab6c5;
            }

            .card__vote {
                background-color: ${surface};
                color: ${palette.accent};
            }

            .full-start__tag,
            .full-start__pg,
            .full-start__status,
            .full-start__button,
            .button,
            .modal__button,
            .selectbox-item,
            .selectbox__item,
            .search-history-key,
            .search-history-list,
            .search-source,
            .simple-keyboard .hg-row .hg-button,
            .torrent-item,
            .torrent-file,
            .torrent-serial,
            .menu-edit-list__item {
                background-color: ${surface} !important;
            }

            .full-start__tag,
            .full-start__pg,
            .full-start__status {
                border-color: ${line};
                border-radius: ${shape.control};
            }

            .search__bar,
            .simple-keyboard .hg-row .hg-button,
            .settings-param__label {
                border-radius: ${shape.control};
            }

            .full-start__button,
            .button,
            .modal__button,
            .head__action,
            .search-history-key,
            .search-history-list,
            .search-source {
                border-radius: ${shape.control};
            }

            .simple-keyboard .hg-row .hg-button.focus {
                border-color: ${focusColor.accent};
            }

            ${cardInfoStyles}
            ${titleColorStyles}
            ${settingsStyles}
            ${settingsPreviewStyles}
            ${focusStyles}
            ${menuStyles}
            ${headerStyles}
            ${playerStyles}
            ${lowPerformanceStyles}
            ${shopThemeStyles}
            ${rainbowStyles}
        `;
    }

    function render() {
        applyPosterQuality();
        applyCardQuality();
        if (document.body) {
            document.body.classList.toggle('lcu-christmas-theme',
                shopValue('christmas_owned', false) && shopValue('christmas_enabled', false));
            document.body.classList.toggle('lcu-ocean-theme',
                shopValue('ocean_theme_owned', false) && shopValue('ocean_theme_enabled', false));
            document.body.classList.toggle('lcu-sunset-theme',
                shopValue('sunset_theme_owned', false) && shopValue('sunset_theme_enabled', false));
            document.body.classList.toggle('lcu-ice-cream-theme',
                shopValue('ice_cream_theme_owned', false) && shopValue('ice_cream_theme_enabled', false));
            document.body.classList.toggle('lcu-low-performance', !!setting('low_performance', false));
        }
        if (!style) {
            style = document.createElement('style');
            style.id = styleId;
            (document.head || document.documentElement).appendChild(style);
        }
        style.textContent = setting('enabled', true) ? buildCss() : '';
    }

    function registerSettings() {
        if (window.lampa_cinema_ui_settings_ready || !window.Lampa ||
            !Lampa.SettingsApi || !Lampa.SettingsApi.addComponent ||
            !Lampa.SettingsApi.addParam) return;

        window.lampa_cinema_ui_settings_ready = true;

        Lampa.Lang.add({
            lcu_settings: { en: 'Cinema UI', ru: 'Cinema UI' },
            lcu_shop: { en: 'Shop', ru: 'Магазин' },
            lcu_shop_balance: { en: 'Candy balance', ru: 'Баланс конфет' },
            lcu_shop_ice_cream_balance: { en: 'Ice creams', ru: 'Мороженое' },
            lcu_shop_ice_cream_button: { en: '🍦 Collect ice cream', ru: '🍦 Забрать мороженое' },
            lcu_shop_ice_cream_claimed: { en: '🍦 Ice cream collected!', ru: '🍦 Мороженое собрано!' },
            lcu_shop_intro: { en: 'Collect candies and ice creams while using Lampa, then spend them on UI themes and color tools.', ru: 'Собирайте конфеты и мороженое в Lampa, затем тратьте их на темы интерфейса и настройки цветов.' },
            lcu_shop_gift_button: { en: '🎁 Claim 10 candies', ru: '🎁 Забрать 10 конфет' },
            lcu_shop_claim_gift: { en: 'Collect available gift', ru: 'Забрать доступный подарок' },
            lcu_shop_quests: { en: 'Quests', ru: 'Задания' },
            lcu_shop_quest_watch_one_hour: { en: 'Quest: Watch 1 hour — {minutes}/60 min · {reward} candies', ru: 'Задание: Смотрите 1 час — {minutes}/60 мин · {reward} конфет' },
            lcu_shop_quest_watch_four_hours: { en: 'Quest: Watch 4 hours — {minutes}/240 min · {reward} candies', ru: 'Задание: Смотрите 4 часа — {minutes}/240 мин · {reward} конфет' },
            lcu_shop_quest_watch_ten_hours: { en: 'Hard quest: Watch 10 hours — {minutes}/600 min · {reward} candies', ru: 'Сложное задание: Смотрите 10 часов — {minutes}/600 мин · {reward} конфет' },
            lcu_shop_quest_discover_movies: { en: 'Quest: Explore 5 films — {count}/5 · {reward} candies', ru: 'Задание: Найдите 5 фильмов — {count}/5 · {reward} конфет' },
            lcu_shop_quest_discover_twenty_movies: { en: 'Hard quest: Explore 20 films — {count}/20 · {reward} candies', ru: 'Сложное задание: Найдите 20 фильмов — {count}/20 · {reward} конфет' },
            lcu_shop_quest_find_avengers: { en: 'Quest: Start Avengers: Doomsday — {reward} candies', ru: 'Задание: Запустите «Мстители: Судный день» — {reward} конфет' },
            lcu_shop_quest_found: { en: 'You found this! Quest completed! +{reward} candies', ru: 'Вы нашли это! Задание выполнено! +{reward} конфет' },
            lcu_shop_quest_collect: { en: 'Collect quest reward · +{reward} candies', ru: 'Забрать награду за задание · +{reward} конфет' },
            lcu_shop_quest_completed: { en: 'Quest completed!', ru: 'Задание выполнено!' },
            lcu_shop_quest_progress: { en: 'Keep watching or exploring to complete this quest.', ru: 'Продолжайте смотреть фильмы или изучать каталог, чтобы выполнить задание.' },
            lcu_shop_gift_wait: { en: 'Next gift in about {minutes} min.', ru: 'Следующий подарок примерно через {minutes} мин.' },
            lcu_shop_gift_claimed: { en: '+10 candies added!', ru: 'Добавлено 10 конфет!' },
            lcu_shop_buy_christmas: { en: 'Unlock Christmas UI — 100 candies', ru: 'Открыть новогоднее оформление — 100 конфет' },
            lcu_shop_christmas_on: { en: 'Christmas UI: ON (click to turn off)', ru: 'Новогоднее оформление: ВКЛ (нажмите, чтобы выключить)' },
            lcu_shop_christmas_off: { en: 'Christmas UI: OFF (click to turn on)', ru: 'Новогоднее оформление: ВЫКЛ (нажмите, чтобы включить)' },
            lcu_shop_christmas_enabled: { en: 'Christmas UI enabled!', ru: 'Новогоднее оформление включено!' },
            lcu_shop_christmas_disabled: { en: 'Christmas UI disabled.', ru: 'Новогоднее оформление выключено.' },
            lcu_shop_christmas_bought: { en: 'Christmas UI unlocked and enabled!', ru: 'Новогоднее оформление открыто и включено!' },
            lcu_shop_buy_gradient: { en: 'Unlock gradient tools — 250 candies', ru: 'Открыть настройки градиента — 250 конфет' },
            lcu_shop_gradient_owned: { en: 'Gradient tools unlocked', ru: 'Настройки градиента открыты' },
            lcu_shop_already_owned: { en: 'Already unlocked.', ru: 'Уже открыто.' },
            lcu_shop_need_candies: { en: 'You need {count} more candies.', ru: 'Не хватает конфет: {count}.' },
            lcu_shop_buy_ocean: { en: 'Unlock Ocean UI theme — 75 candies', ru: 'Открыть тему «Океан» — 75 конфет' },
            lcu_shop_buy_sunset: { en: 'Unlock Sunset UI theme — 75 candies', ru: 'Открыть тему «Закат» — 75 конфет' },
            lcu_shop_buy_ice_cream_theme: { en: 'Unlock Ice Cream UI theme — 3 ice creams', ru: 'Открыть тему «Мороженое» — 3 мороженых' },
            lcu_shop_buy_color_pack: { en: 'Unlock 4-color gradients — 150 candies', ru: 'Открыть 4-цветные градиенты — 150 конфет' },
            lcu_shop_color_pack_owned: { en: '4-color gradients unlocked', ru: '4-цветные градиенты открыты' },
            lcu_shop_color_pack_requires_gradient: { en: 'Unlock gradient tools first.', ru: 'Сначала откройте настройки градиента.' },
            lcu_shop_need_ice_cream: { en: 'You need {count} more ice creams.', ru: 'Не хватает мороженого: {count}.' },
            lcu_shop_theme_on: { en: 'Theme enabled.', ru: 'Тема включена.' },
            lcu_shop_theme_off: { en: 'Theme disabled.', ru: 'Тема выключена.' },
            lcu_shop_theme_bought: { en: 'Theme unlocked and enabled!', ru: 'Тема открыта и включена!' },
            lcu_shop_ocean: { en: 'Ocean UI', ru: 'Тема «Океан»' },
            lcu_shop_sunset: { en: 'Sunset UI', ru: 'Тема «Закат»' },
            lcu_shop_ice_cream_theme: { en: 'Ice Cream UI', ru: 'Тема «Мороженое»' },
            lcu_gradient_four: { en: '4 colors', ru: '4 цвета' },
            lcu_shop_admin_title: { en: 'Admin panel', ru: 'Панель администратора' },
            lcu_shop_admin_candy_amount: { en: 'Candies to add', ru: 'Сколько добавить конфет' },
            lcu_shop_admin_ice_cream_amount: { en: 'Ice creams to add', ru: 'Сколько добавить мороженого' },
            lcu_shop_admin_grant_candies: { en: 'Grant candies', ru: 'Добавить конфеты' },
            lcu_shop_admin_grant_ice_cream: { en: 'Grant ice creams', ru: 'Добавить мороженое' },
            lcu_shop_admin_invalid: { en: 'Enter a whole number from 1 to 2147483647.', ru: 'Введите целое число от 1 до 2147483647.' },
            lcu_shop_admin_granted: { en: 'Added {count} {currency}.', ru: 'Добавлено: {count} ({currency}).' },
            lcu_gradient_animated: { en: 'Animate custom gradient', ru: 'Анимировать градиент' },
            lcu_gradient_animated_hint: { en: 'Turn the moving shimmer on or off for your custom gradient.', ru: 'Включить или выключить движение градиента.' },
            lcu_gradient_count: { en: 'Gradient colors', ru: 'Количество цветов градиента' },
            lcu_gradient_count_hint: { en: 'Choose a two- or three-color gradient.', ru: 'Выберите градиент из двух или трех цветов.' },
            lcu_gradient_two: { en: '2 colors', ru: '2 цвета' },
            lcu_gradient_three: { en: '3 colors', ru: '3 цвета' },
            lcu_gradient_color_1: { en: 'Gradient color 1', ru: 'Цвет градиента 1' },
            lcu_gradient_color_2: { en: 'Gradient color 2', ru: 'Цвет градиента 2' },
            lcu_gradient_color_3: { en: 'Gradient color 3', ru: 'Цвет градиента 3' },
            lcu_gradient_color_4: { en: 'Gradient color 4', ru: 'Цвет градиента 4' },
            lcu_language: { en: 'Plugin language', ru: 'Язык плагина' },
            lcu_language_hint: { en: 'Choose the language for these settings. Lampa restarts to apply it.', ru: 'Выберите язык настроек плагина. Для применения Lampa перезапустится.' },
            lcu_lang_auto: { en: 'Use Lampa language', ru: 'Как в Lampa' },
            lcu_lang_en: { en: 'English', ru: 'Английский' },
            lcu_lang_ru: { en: 'Russian', ru: 'Русский' },
            lcu_lang_uk: { en: 'Ukrainian', ru: 'Украинский' },
            lcu_enabled: { en: 'Enable Cinema UI', ru: 'Включить Cinema UI' },
            lcu_enabled_hint: { en: 'Turn the visual theme on or off.', ru: 'Включить или выключить оформление.' },
            lcu_accent: { en: 'Accent color', ru: 'Цвет акцента' },
            lcu_rounded: { en: 'Rounded posters', ru: 'Скругленные постеры' },
            lcu_rounded_hint: { en: 'Use soft corners on movie cards.', ru: 'Скруглять углы карточек фильмов.' },
            lcu_player: { en: 'Cinematic player controls', ru: 'Кинематографичный плеер' },
            lcu_player_hint: { en: 'Apply the matching style to player controls.', ru: 'Применить оформление к управлению плеером.' },
            lcu_menu_look: { en: 'Main menu design', ru: 'Стиль главного меню' },
            lcu_menu_look_hint: { en: 'Choose filled, soft, or accent-rail menu focus.', ru: 'Выберите заливку, мягкую подсветку или цветную линию фокуса.' },
            lcu_header: { en: 'Header design', ru: 'Стиль верхней панели' },
            lcu_header_hint: { en: 'Choose a clear, accent-line, or solid header.', ru: 'Выберите прозрачную панель, линию акцента или плотный фон.' },
            lcu_card_size: { en: 'Poster size', ru: 'Размер постеров' },
            lcu_card_size_hint: { en: 'Choose how many posters fit in a row.', ru: 'Настройте размер постеров в строке.' },
            lcu_card_info: { en: 'Show poster details', ru: 'Показывать данные постера' },
            lcu_surface_color: { en: 'Panel tint color', ru: 'Цвет панелей' },
            lcu_focus_color: { en: 'Focused control color', ru: 'Цвет выделения элементов' },
            lcu_row_title_color: { en: 'Section title color', ru: 'Цвет заголовков разделов' },
            lcu_card_title_color: { en: 'Movie title color', ru: 'Цвет названий фильмов' },
            lcu_badge_color: { en: 'Quality badge color', ru: 'Цвет значка качества' },
            lcu_divider_color: { en: 'Divider color', ru: 'Цвет разделителей' },
            lcu_card_info_hint: { en: 'Show or hide year and rating on cards.', ru: 'Показывать или скрывать год и рейтинг.' },
            lcu_surface_color_hint: { en: 'Tint translucent panels with any palette color.', ru: 'Окрасьте полупрозрачные панели в любой цвет палитры.' },
            lcu_focus_color_hint: { en: 'Choose an independent color for focused controls.', ru: 'Выберите отдельный цвет для выделенных элементов.' },
            lcu_row_title_color_hint: { en: 'Set the color of row and section headings.', ru: 'Настройте цвет заголовков строк и разделов.' },
            lcu_card_title_color_hint: { en: 'Set the color of movie titles on posters.', ru: 'Настройте цвет названий фильмов на постерах.' },
            lcu_badge_color_hint: { en: 'Set the background and text color of provider quality badges.', ru: 'Настройте цвет фона и текста значков качества источников.' },
            lcu_divider_color_hint: { en: 'Set the color used for interface borders and dividers.', ru: 'Настройте цвет границ и разделителей интерфейса.' },
            lcu_background: { en: 'Background theme', ru: 'Цветовая тема' },
            lcu_size: { en: 'Interface size', ru: 'Размер интерфейса' },
            lcu_menu: { en: 'Menu spacing', ru: 'Интервалы меню' },
            lcu_menu_background: { en: 'Main menu background', ru: 'Фон главного меню' },
            lcu_menu_color: { en: 'Main menu color', ru: 'Цвет главного меню' },
            lcu_menu_opacity: { en: 'Main menu color strength', ru: 'Насыщенность цвета меню' },
            lcu_menu_text_color: { en: 'Main menu text color', ru: 'Цвет текста меню' },
            lcu_menu_line: { en: 'Main menu border', ru: 'Граница главного меню' },
            lcu_menu_line_color: { en: 'Main menu border color', ru: 'Цвет границы меню' },
            lcu_menu_focus_color: { en: 'Main menu focus color', ru: 'Цвет выделения меню' },
            lcu_menu_width: { en: 'Main menu width', ru: 'Ширина главного меню' },
            lcu_menu_icon_size: { en: 'Main menu icon size', ru: 'Размер значков меню' },
            lcu_menu_shadow: { en: 'Main menu shadow', ru: 'Тень главного меню' },
            lcu_menu_dividers: { en: 'Main menu dividers', ru: 'Разделители пунктов меню' },
            lcu_header_color: { en: 'Top panel color', ru: 'Цвет верхней панели' },
            lcu_header_opacity: { en: 'Top panel color strength', ru: 'Насыщенность верхней панели' },
            lcu_header_text_color: { en: 'Top panel text color', ru: 'Цвет текста верхней панели' },
            lcu_header_line_color: { en: 'Top panel line color', ru: 'Цвет линии верхней панели' },
            lcu_header_height: { en: 'Top panel size', ru: 'Размер верхней панели' },
            lcu_header_actions: { en: 'Top panel buttons', ru: 'Кнопки верхней панели' },
            lcu_corner_color: { en: 'Poster focus-corner color', ru: 'Цвет углов выделения постера' },
            lcu_corner_width: { en: 'Poster focus-corner thickness', ru: 'Толщина углов выделения' },
            lcu_poster_quality: { en: 'Poster image quality', ru: 'Качество постеров' },
            lcu_low_performance: { en: 'Low-performance mode', ru: 'Режим для слабых устройств' },
            lcu_low_performance_hint: { en: 'Reduces poster resolution and visual effects from this plugin for slower TVs and PCs.', ru: 'Снижает разрешение постеров и визуальные эффекты этого плагина для слабых ТВ и ПК.' },
            lcu_prefer_4k: { en: 'Prefer 4K video', ru: 'Предпочитать видео 4K' },
            lcu_prefer_4k_hint: { en: 'Select 2160p when a movie or episode provides it; otherwise use the source default.', ru: 'Выбирать 2160p, если фильм или серия поддерживает это разрешение; иначе использовать качество источника.' },
            lcu_show_source_quality: { en: 'Show plugin quality on movie posters', ru: 'Показывать качество источника на постерах' },
            lcu_poster_backdrop: { en: 'Poster-colored home background', ru: 'Фон из цветов постеров' },
            lcu_focus: { en: 'Accent focus highlight', ru: 'Цветовая подсветка фокуса' },
            lcu_background_hint: { en: 'Choose the dark background used across the app.', ru: 'Выберите темный фон для приложения.' },
            lcu_size_hint: { en: 'Increase text and controls for easier viewing.', ru: 'Увеличить текст и элементы управления.' },
            lcu_menu_hint: { en: 'Choose compact or more spacious menu items.', ru: 'Выберите плотность пунктов меню.' },
            lcu_menu_background_hint: { en: 'Choose how the main menu uses the selected colors.', ru: 'Выберите фон главного меню из заданных цветов.' },
            lcu_menu_background_surface: { en: 'Follow surface setting', ru: 'Как у остальных панелей' },
            lcu_menu_background_theme: { en: 'Use selected background theme', ru: 'Использовать выбранную цветовую тему' },
            lcu_menu_background_accent: { en: 'Use selected accent color', ru: 'Использовать цвет акцента' },
            lcu_menu_background_transparent: { en: 'Transparent', ru: 'Прозрачный' },
            lcu_menu_color_hint: { en: 'Choose an independent color for the main menu.', ru: 'Выберите отдельный цвет главного меню.' },
            lcu_menu_opacity_hint: { en: 'Adjust the opacity when the custom menu color is selected.', ru: 'Настройте прозрачность собственного цвета меню.' },
            lcu_menu_text_color_hint: { en: 'Set the main menu label color.', ru: 'Выберите цвет надписей главного меню.' },
            lcu_menu_line_hint: { en: 'Show a subtle or colored divider at the menu edge.', ru: 'Показывать тонкую или цветную границу меню.' },
            lcu_menu_line_color_hint: { en: 'Pick the main menu divider color.', ru: 'Выберите цвет границы меню.' },
            lcu_menu_focus_color_hint: { en: 'Set the focused menu item color independently.', ru: 'Настройте цвет выбранного пункта меню отдельно.' },
            lcu_menu_width_hint: { en: 'Choose a compact, standard, or wide menu.', ru: 'Выберите компактную, обычную или широкую ширину меню.' },
            lcu_menu_icon_size_hint: { en: 'Adjust the size of navigation icons.', ru: 'Настройте размер значков навигации.' },
            lcu_menu_shadow_hint: { en: 'Set the menu edge shadow.', ru: 'Настройте тень по краю меню.' },
            lcu_menu_dividers_hint: { en: 'Show separators between main menu items.', ru: 'Показывать линии между пунктами меню.' },
            lcu_header_color_hint: { en: 'Choose the top panel color independently.', ru: 'Выберите отдельный цвет верхней панели.' },
            lcu_header_opacity_hint: { en: 'Adjust the top panel color transparency.', ru: 'Настройте прозрачность цвета верхней панели.' },
            lcu_header_text_color_hint: { en: 'Choose the top panel text and icon color.', ru: 'Выберите цвет текста и значков верхней панели.' },
            lcu_header_line_color_hint: { en: 'Choose the top panel divider color.', ru: 'Выберите цвет разделительной линии верхней панели.' },
            lcu_header_height_hint: { en: 'Adjust the top panel scale.', ru: 'Настройте размер верхней панели.' },
            lcu_header_actions_hint: { en: 'Choose plain or colored top panel buttons.', ru: 'Выберите обычные или цветные кнопки верхней панели.' },
            lcu_corner_color_hint: { en: 'Choose the focused poster corner color, separate from the main accent.', ru: 'Выберите цвет углов постера отдельно от основного акцента.' },
            lcu_corner_width_hint: { en: 'Set the thickness of the focused poster outline.', ru: 'Настройте толщину рамки выбранного постера.' },
            lcu_poster_quality_hint: { en: 'Use Lampa maximum poster quality (w500). New posters use the setting; reload to refresh existing ones.', ru: 'Максимальное качество постеров Lampa (w500). Для обновления уже загруженных постеров перезапустите приложение.' },
            lcu_show_source_quality_hint: { en: 'Show quality labels supplied by your plugins on movie cards. A label appears only when a provider includes quality data for that movie.', ru: 'Показывать метки качества, переданные плагинами для фильма. Метка появится только если источник предоставляет данные о качестве.' },
            lcu_poster_backdrop_hint: { en: 'Enable the dynamic background made from the focused poster. Off keeps your chosen theme color.', ru: 'Включите динамический фон из выбранного постера. Если выключено, используется выбранная цветовая тема.' },
            lcu_focus_hint: { en: 'Use the selected accent on focused controls.', ru: 'Подсвечивать выбранные элементы цветом акцента.' },
            lcu_surface: { en: 'Surface transparency', ru: 'Прозрачность элементов' },
            lcu_surface_hint: { en: 'Choose transparent, lightly tinted, or solid surfaces. Settings stay opaque.', ru: 'Выберите прозрачные, полупрозрачные или плотные панели. Настройки остаются непрозрачными.' },
            lcu_shape: { en: 'Corner style', ru: 'Форма углов' },
            lcu_shape_hint: { en: 'Set the shape of posters and controls.', ru: 'Настройте форму постеров и элементов управления.' },
            lcu_pill: { en: 'Filled accent', ru: 'Заливка акцентом' },
            lcu_menu_soft: { en: 'Soft highlight', ru: 'Мягкая подсветка' },
            lcu_rail: { en: 'Accent rail', ru: 'Цветная линия' },
            lcu_line_style: { en: 'Accent line', ru: 'Линия акцента' },
            lcu_mint: { en: 'Mint', ru: 'Мятный' },
            lcu_emerald: { en: 'Emerald', ru: 'Изумрудный' },
            lcu_green: { en: 'Green', ru: 'Зеленый' },
            lcu_lime: { en: 'Lime', ru: 'Лаймовый' },
            lcu_yellow: { en: 'Yellow', ru: 'Желтый' },
            lcu_gold: { en: 'Gold', ru: 'Золотой' },
            lcu_amber: { en: 'Amber', ru: 'Янтарный' },
            lcu_orange: { en: 'Orange', ru: 'Оранжевый' },
            lcu_coral: { en: 'Coral', ru: 'Коралловый' },
            lcu_red: { en: 'Red', ru: 'Красный' },
            lcu_rose: { en: 'Rose', ru: 'Розовый' },
            lcu_pink: { en: 'Pink', ru: 'Розовый яркий' },
            lcu_fuchsia: { en: 'Fuchsia', ru: 'Фуксия' },
            lcu_purple: { en: 'Purple', ru: 'Пурпурный' },
            lcu_violet: { en: 'Violet', ru: 'Фиолетовый' },
            lcu_indigo: { en: 'Indigo', ru: 'Индиго' },
            lcu_blue: { en: 'Blue', ru: 'Синий' },
            lcu_sky: { en: 'Sky blue', ru: 'Небесно-голубой' },
            lcu_cyan: { en: 'Cyan', ru: 'Циан' },
            lcu_teal: { en: 'Teal', ru: 'Бирюзовый' },
            lcu_chartreuse: { en: 'Chartreuse', ru: 'Шартрез' },
            lcu_spring: { en: 'Spring green', ru: 'Весенний зеленый' },
            lcu_grass: { en: 'Grass green', ru: 'Травяной' },
            lcu_fern: { en: 'Fern green', ru: 'Папоротниковый' },
            lcu_seafoam: { en: 'Seafoam', ru: 'Морская пена' },
            lcu_pistachio: { en: 'Pistachio', ru: 'Фисташковый' },
            lcu_lemon: { en: 'Lemon', ru: 'Лимонный' },
            lcu_canary: { en: 'Canary yellow', ru: 'Канареечный' },
            lcu_sunflower: { en: 'Sunflower', ru: 'Подсолнечный' },
            lcu_saffron: { en: 'Saffron', ru: 'Шафрановый' },
            lcu_mustard: { en: 'Mustard', ru: 'Горчичный' },
            lcu_honey: { en: 'Honey', ru: 'Медовый' },
            lcu_tangerine: { en: 'Tangerine', ru: 'Мандариновый' },
            lcu_peach: { en: 'Peach', ru: 'Персиковый' },
            lcu_apricot: { en: 'Apricot', ru: 'Абрикосовый' },
            lcu_scarlet: { en: 'Scarlet', ru: 'Алый' },
            lcu_vermilion: { en: 'Vermilion', ru: 'Киноварь' },
            lcu_cherry: { en: 'Cherry', ru: 'Вишневый' },
            lcu_raspberry: { en: 'Raspberry', ru: 'Малиновый' },
            lcu_magenta: { en: 'Magenta', ru: 'Пурпурная маджента' },
            lcu_blush: { en: 'Blush pink', ru: 'Пудрово-розовый' },
            lcu_lilac: { en: 'Lilac', ru: 'Сиреневый' },
            lcu_mauve: { en: 'Mauve', ru: 'Лилово-розовый' },
            lcu_grape: { en: 'Grape', ru: 'Виноградный' },
            lcu_periwinkle: { en: 'Periwinkle', ru: 'Барвинок' },
            lcu_azure: { en: 'Azure', ru: 'Лазурный' },
            lcu_cerulean: { en: 'Cerulean', ru: 'Лазурно-синий' },
            lcu_turquoise: { en: 'Turquoise', ru: 'Бирюза' },
            lcu_steel: { en: 'Steel blue', ru: 'Стальной синий' },
            lcu_ice: { en: 'Ice blue', ru: 'Ледяной голубой' },
            lcu_midnight: { en: 'Midnight blue', ru: 'Полночный синий' },
            lcu_oled: { en: 'OLED black', ru: 'Черный OLED' },
            lcu_plum: { en: 'Deep plum', ru: 'Темная слива' },
            lcu_graphite: { en: 'Graphite', ru: 'Графит' },
            lcu_navy: { en: 'Navy', ru: 'Темно-синий' },
            lcu_ocean: { en: 'Ocean', ru: 'Океан' },
            lcu_arctic: { en: 'Arctic', ru: 'Арктика' },
            lcu_forest: { en: 'Forest', ru: 'Лес' },
            lcu_jade: { en: 'Jade', ru: 'Нефрит' },
            lcu_olive: { en: 'Olive', ru: 'Олива' },
            lcu_bronze: { en: 'Bronze', ru: 'Бронза' },
            lcu_ember: { en: 'Ember', ru: 'Уголь' },
            lcu_ruby: { en: 'Ruby', ru: 'Рубин' },
            lcu_crimson: { en: 'Crimson', ru: 'Малиновый' },
            lcu_rosewood: { en: 'Rosewood', ru: 'Палисандр' },
            lcu_lavender: { en: 'Lavender', ru: 'Лаванда' },
            lcu_iris: { en: 'Iris', ru: 'Ирис' },
            lcu_cobalt: { en: 'Cobalt', ru: 'Кобальт' },
            lcu_royal: { en: 'Royal', ru: 'Королевский синий' },
            lcu_slate: { en: 'Slate', ru: 'Сланец' },
            lcu_storm: { en: 'Storm', ru: 'Шторм' },
            lcu_mocha: { en: 'Mocha', ru: 'Мокко' },
            lcu_obsidian: { en: 'Obsidian', ru: 'Обсидиан' },
            lcu_sapphire: { en: 'Sapphire', ru: 'Сапфир' },
            lcu_petrol: { en: 'Petrol', ru: 'Петрольный' },
            lcu_pine: { en: 'Pine', ru: 'Сосновый' },
            lcu_burgundy: { en: 'Burgundy', ru: 'Бордовый' },
            lcu_amethyst: { en: 'Amethyst', ru: 'Аметист' },
            lcu_copper: { en: 'Copper', ru: 'Медный' },
            lcu_charcoal: { en: 'Charcoal', ru: 'Угольный' },
            lcu_rainbow: { en: 'Rainbow', ru: 'Радужный' },
            lcu_white: { en: 'White', ru: 'Белый' },
            lcu_dark: { en: 'Dark', ru: 'Темный' },
            lcu_selected_color: { en: 'Selected color', ru: 'Выбранный цвет' },
            lcu_theme_default: { en: 'Use background theme', ru: 'Цвет фоновой темы' },
            lcu_default: { en: 'Default', ru: 'По умолчанию' },
            lcu_auto_contrast: { en: 'Automatic contrast', ru: 'Автоматический контраст' },
            lcu_none: { en: 'None', ru: 'Нет' },
            lcu_small: { en: 'Small', ru: 'Маленький' },
            lcu_wide: { en: 'Wide', ru: 'Широкий' },
            lcu_subtle_line: { en: 'Subtle line', ru: 'Тонкая линия' },
            lcu_color_line: { en: 'Colored line', ru: 'Цветная линия' },
            lcu_opaque: { en: 'Opaque', ru: 'Непрозрачный' },
            lcu_strong: { en: 'Strong', ru: 'Насыщенный' },
            lcu_thin: { en: 'Thin', ru: 'Тонкая' },
            lcu_bold: { en: 'Thick', ru: 'Толстая' },
            lcu_chips: { en: 'Colored buttons', ru: 'Цветные кнопки' },
            lcu_plain: { en: 'Plain buttons', ru: 'Обычные кнопки' },
            lcu_high_quality: { en: 'Maximum (w500)', ru: 'Максимальное (w500)' },
            lcu_standard_quality: { en: 'Standard (w300)', ru: 'Стандартное (w300)' },
            lcu_normal: { en: 'Standard', ru: 'Обычный' },
            lcu_large: { en: 'Large', ru: 'Крупный' },
            lcu_xlarge: { en: 'Extra large', ru: 'Очень крупный' },
            lcu_card_compact: { en: 'Compact', ru: 'Компактные' },
            lcu_card_standard: { en: 'Standard', ru: 'Стандартные' },
            lcu_card_large: { en: 'Large', ru: 'Крупные' },
            lcu_compact: { en: 'Compact', ru: 'Компактное' },
            lcu_balanced: { en: 'Balanced', ru: 'Стандартное' },
            lcu_spacious: { en: 'Spacious', ru: 'Просторное' },
            lcu_clear: { en: 'Fully transparent', ru: 'Полностью прозрачные' },
            lcu_subtle: { en: 'Soft tint', ru: 'Легкий оттенок' },
            lcu_solid: { en: 'Mostly solid', ru: 'Плотные панели' },
            lcu_square: { en: 'Square', ru: 'Квадратные' },
            lcu_soft: { en: 'Soft', ru: 'Мягкие' },
            lcu_round: { en: 'Round', ru: 'Круглые' }
        });

        var originalTranslate = Lampa.Lang.translate;
        Lampa.Lang.translate = function (name, language) {
            if (!language && typeof name === 'string' && name.indexOf('lcu_') === 0) {
                var selectedLanguage = setting('language', 'auto');
                if (selectedLanguage !== 'auto') language = selectedLanguage;
            }
            return originalTranslate.call(this, name, language);
        };
        if (Lampa.Lang.AddTranslation) {
            Lampa.Lang.AddTranslation('uk', {
                lcu_settings: 'Cinema UI',
                lcu_shop: 'Магазин',
                lcu_shop_balance: 'Баланс цукерок',
                lcu_shop_ice_cream_balance: 'Морозиво',
                lcu_shop_ice_cream_button: '🍦 Забрати морозиво',
                lcu_shop_ice_cream_claimed: '🍦 Морозиво зібрано!',
                lcu_shop_intro: 'Збирайте цукерки та морозиво під час користування Lampa й витрачайте їх на теми інтерфейсу та налаштування кольорів.',
                lcu_shop_gift_button: '🎁 Забрати 10 цукерок',
                lcu_shop_claim_gift: 'Забрати доступний подарунок',
                lcu_shop_quests: 'Завдання',
                lcu_shop_quest_watch_one_hour: 'Завдання: Дивіться 1 годину — {minutes}/60 хв · {reward} цукерок',
                lcu_shop_quest_watch_four_hours: 'Завдання: Дивіться 4 години — {minutes}/240 хв · {reward} цукерок',
                lcu_shop_quest_watch_ten_hours: 'Складне завдання: Дивіться 10 годин — {minutes}/600 хв · {reward} цукерок',
                lcu_shop_quest_discover_movies: 'Завдання: Знайдіть 5 фільмів — {count}/5 · {reward} цукерок',
                lcu_shop_quest_discover_twenty_movies: 'Складне завдання: Знайдіть 20 фільмів — {count}/20 · {reward} цукерок',
                lcu_shop_quest_find_avengers: 'Завдання: Запустіть «Месники: Судний день» — {reward} цукерок',
                lcu_shop_quest_found: 'Ви знайшли це! Завдання виконано! +{reward} цукерок',
                lcu_shop_quest_collect: 'Забрати нагороду за завдання · +{reward} цукерок',
                lcu_shop_quest_completed: 'Завдання виконано!',
                lcu_shop_quest_progress: 'Продовжуйте дивитися фільми або переглядати каталог, щоб виконати завдання.',
                lcu_shop_gift_wait: 'Наступний подарунок приблизно через {minutes} хв.',
                lcu_shop_gift_claimed: 'Додано 10 цукерок!',
                lcu_shop_buy_christmas: 'Відкрити різдвяне оформлення — 100 цукерок',
                lcu_shop_christmas_on: 'Різдвяне оформлення: УВІМК (натисніть, щоб вимкнути)',
                lcu_shop_christmas_off: 'Різдвяне оформлення: ВИМК (натисніть, щоб увімкнути)',
                lcu_shop_christmas_enabled: 'Різдвяне оформлення увімкнено!',
                lcu_shop_christmas_disabled: 'Різдвяне оформлення вимкнено.',
                lcu_shop_christmas_bought: 'Різдвяне оформлення відкрито й увімкнено!',
                lcu_shop_buy_gradient: 'Відкрити налаштування градієнта — 250 цукерок',
                lcu_shop_gradient_owned: 'Налаштування градієнта відкриті',
                lcu_shop_already_owned: 'Вже відкрито.',
                lcu_shop_need_candies: 'Не вистачає цукерок: {count}.',
                lcu_shop_buy_ocean: 'Відкрити тему «Океан» — 75 цукерок',
                lcu_shop_buy_sunset: 'Відкрити тему «Захід сонця» — 75 цукерок',
                lcu_shop_buy_ice_cream_theme: 'Відкрити тему «Морозиво» — 3 порції',
                lcu_shop_buy_color_pack: 'Відкрити 4-кольорові градієнти — 150 цукерок',
                lcu_shop_color_pack_owned: '4-кольорові градієнти відкриті',
                lcu_shop_color_pack_requires_gradient: 'Спочатку відкрийте налаштування градієнта.',
                lcu_shop_need_ice_cream: 'Не вистачає морозива: {count}.',
                lcu_shop_theme_on: 'Тему увімкнено.',
                lcu_shop_theme_off: 'Тему вимкнено.',
                lcu_shop_theme_bought: 'Тему відкрито й увімкнено!',
                lcu_shop_ocean: 'Тема «Океан»',
                lcu_shop_sunset: 'Тема «Захід сонця»',
                lcu_shop_ice_cream_theme: 'Тема «Морозиво»',
                lcu_gradient_four: '4 кольори',
                lcu_shop_admin_title: 'Панель адміністратора',
                lcu_shop_admin_candy_amount: 'Скільки додати цукерок',
                lcu_shop_admin_ice_cream_amount: 'Скільки додати морозива',
                lcu_shop_admin_grant_candies: 'Додати цукерки',
                lcu_shop_admin_grant_ice_cream: 'Додати морозиво',
                lcu_shop_admin_invalid: 'Введіть ціле число від 1 до 2147483647.',
                lcu_shop_admin_granted: 'Додано: {count} ({currency}).',
                lcu_gradient_animated: 'Анімувати власний градієнт',
                lcu_gradient_animated_hint: 'Увімкнути або вимкнути рух градієнта.',
                lcu_gradient_count: 'Кількість кольорів градієнта',
                lcu_gradient_count_hint: 'Оберіть градієнт із двох або трьох кольорів.',
                lcu_gradient_two: '2 кольори',
                lcu_gradient_three: '3 кольори',
                lcu_gradient_color_1: 'Колір градієнта 1',
                lcu_gradient_color_2: 'Колір градієнта 2',
                lcu_gradient_color_3: 'Колір градієнта 3',
                lcu_gradient_color_4: 'Колір градієнта 4',
                lcu_language: 'Мова плагіна',
                lcu_language_hint: 'Оберіть мову налаштувань плагіна. Для застосування Lampa перезапуститься.',
                lcu_lang_auto: 'Як у Lampa',
                lcu_lang_en: 'Англійська',
                lcu_lang_ru: 'Російська',
                lcu_lang_uk: 'Українська',
                lcu_enabled: 'Увімкнути Cinema UI',
                lcu_accent: 'Колір акценту',
                lcu_background: 'Тема фону',
                lcu_menu_color: 'Колір головного меню',
                lcu_header_color: 'Колір верхньої панелі',
                lcu_corner_color: 'Колір кутів виділення постера',
                lcu_rounded: 'Заокруглені постери',
                lcu_rounded_hint: 'Використовувати мʼякі кути для карток фільмів.',
                lcu_player: 'Кінематографічне керування плеєром',
                lcu_player_hint: 'Застосувати відповідне оформлення до керування плеєром.',
                lcu_menu_look: 'Стиль головного меню',
                lcu_menu_look_hint: 'Оберіть заливку, мʼяке підсвічування або кольорову лінію меню.',
                lcu_header: 'Стиль верхньої панелі',
                lcu_header_hint: 'Оберіть прозорий фон, кольорову лінію або суцільне тло.',
                lcu_card_size: 'Розмір постерів',
                lcu_card_size_hint: 'Оберіть кількість постерів у рядку.',
                lcu_card_info: 'Показувати дані постера',
                lcu_card_info_hint: 'Показувати або приховувати рік і рейтинг на картках.',
                lcu_surface_color_hint: 'Тонуйте напівпрозорі панелі кольорами палітри.',
                lcu_focus_color_hint: 'Оберіть окремий колір виділених елементів.',
                lcu_row_title_color_hint: 'Оберіть колір заголовків рядків і розділів.',
                lcu_card_title_color_hint: 'Оберіть колір назв фільмів на постерах.',
                lcu_badge_color_hint: 'Оберіть колір тла та тексту позначок якості.',
                lcu_divider_color_hint: 'Оберіть колір меж і розділювачів інтерфейсу.',
                lcu_size: 'Розмір інтерфейсу',
                lcu_menu: 'Відступи меню',
                lcu_menu_width: 'Ширина головного меню',
                lcu_menu_icon_size: 'Розмір значків меню',
                lcu_menu_shadow: 'Тінь головного меню',
                lcu_menu_dividers: 'Розділювачі головного меню',
                lcu_header_opacity: 'Насиченість кольору верхньої панелі',
                lcu_header_height: 'Розмір верхньої панелі',
                lcu_header_actions: 'Кнопки верхньої панелі',
                lcu_corner_width: 'Товщина кутів виділення постера',
                lcu_poster_quality: 'Якість зображень постерів',
                lcu_low_performance: 'Режим для слабких пристроїв',
                lcu_low_performance_hint: 'Знижує роздільну здатність постерів і візуальні ефекти цього плагіна для слабких ТВ та ПК.',
                lcu_prefer_4k: 'Віддавати перевагу відео 4K',
                lcu_prefer_4k_hint: 'Вибирати 2160p, якщо фільм або серія підтримує цю роздільну здатність; інакше використовувати якість джерела.',
                lcu_show_source_quality: 'Показувати якість джерела на постерах',
                lcu_poster_backdrop: 'Тло головної сторінки з кольорів постера',
                lcu_focus: 'Підсвічування акцентом',
                lcu_size_hint: 'Збільште текст та елементи керування для зручності.',
                lcu_menu_hint: 'Оберіть компактні або просторі пункти меню.',
                lcu_menu_background_hint: 'Оберіть спосіб використання кольорів у головному меню.',
                lcu_menu_background_surface: 'Як у решти панелей',
                lcu_menu_background_theme: 'Використовувати обрану тему фону',
                lcu_menu_background_accent: 'Використовувати колір акценту',
                lcu_menu_background_transparent: 'Прозорий',
                lcu_menu_opacity_hint: 'Налаштуйте прозорість власного кольору меню.',
                lcu_menu_text_color_hint: 'Оберіть колір підписів головного меню.',
                lcu_menu_line_hint: 'Показувати тонкий або кольоровий розділювач біля меню.',
                lcu_menu_line_color_hint: 'Оберіть колір межі головного меню.',
                lcu_menu_focus_color_hint: 'Налаштуйте окремий колір виділеного пункту меню.',
                lcu_menu_width_hint: 'Оберіть компактне, стандартне або широке меню.',
                lcu_menu_icon_size_hint: 'Налаштуйте розмір значків навігації.',
                lcu_menu_shadow_hint: 'Налаштуйте тінь краю меню.',
                lcu_menu_dividers_hint: 'Показувати розділювачі між пунктами меню.',
                lcu_header_color_hint: 'Оберіть окремий колір верхньої панелі.',
                lcu_header_opacity_hint: 'Налаштуйте прозорість кольору верхньої панелі.',
                lcu_header_text_color_hint: 'Оберіть колір тексту та значків верхньої панелі.',
                lcu_header_line_color_hint: 'Оберіть колір лінії верхньої панелі.',
                lcu_header_height_hint: 'Налаштуйте розмір верхньої панелі.',
                lcu_header_actions_hint: 'Оберіть звичайні або кольорові кнопки верхньої панелі.',
                lcu_corner_color_hint: 'Оберіть колір кутів виділення постера окремо від акценту.',
                lcu_corner_width_hint: 'Налаштуйте товщину рамки вибраного постера.',
                lcu_poster_quality_hint: 'Використовувати максимальну якість постерів Lampa (w500). Перезапустіть застосунок, щоб оновити вже завантажені постери.',
                lcu_show_source_quality_hint: 'Показувати позначки якості, надані плагінами. Позначка зʼявиться, лише якщо джерело має ці дані.',
                lcu_poster_backdrop_hint: 'Увімкнути динамічне тло з вибраного постера. Якщо вимкнено, використовується обрана тема.',
                lcu_focus_hint: 'Використовувати обраний акцент для виділених елементів.',
                lcu_surface: 'Прозорість поверхонь',
                lcu_surface_hint: 'Оберіть прозорі, з легким відтінком або суцільні панелі. Налаштування залишаються непрозорими.',
                lcu_shape: 'Форма кутів',
                lcu_shape_hint: 'Налаштуйте форму постерів і елементів керування.',
                lcu_pill: 'Заливка акцентом',
                lcu_menu_soft: 'Мʼяке підсвічування',
                lcu_rail: 'Кольорова лінія',
                lcu_line_style: 'Лінія акценту',
                lcu_midnight: 'Опівнічний синій',
                lcu_oled: 'Чорний OLED',
                lcu_plum: 'Темна слива',
                lcu_graphite: 'Графіт',
                lcu_navy: 'Темно-синій',
                lcu_ocean: 'Океан',
                lcu_arctic: 'Арктика',
                lcu_forest: 'Лісовий',
                lcu_jade: 'Нефритовий',
                lcu_olive: 'Оливковий',
                lcu_bronze: 'Бронзовий',
                lcu_ember: 'Жар',
                lcu_ruby: 'Рубіновий',
                lcu_crimson: 'Малиновий',
                lcu_rosewood: 'Палісандр',
                lcu_lavender: 'Лавандовий',
                lcu_iris: 'Ірис',
                lcu_cobalt: 'Кобальтовий',
                lcu_royal: 'Королівський синій',
                lcu_slate: 'Сланцевий',
                lcu_storm: 'Штормовий',
                lcu_mocha: 'Мокко',
                lcu_obsidian: 'Обсидіановий',
                lcu_sapphire: 'Сапфіровий',
                lcu_petrol: 'Петрольний',
                lcu_pine: 'Сосновий',
                lcu_burgundy: 'Бордовий',
                lcu_amethyst: 'Аметистовий',
                lcu_copper: 'Мідний',
                lcu_charcoal: 'Вугільний',
                lcu_rainbow: 'Веселковий',
                lcu_mint: 'Мʼятний',
                lcu_emerald: 'Смарагдовий',
                lcu_green: 'Зелений',
                lcu_lime: 'Лаймовий',
                lcu_yellow: 'Жовтий',
                lcu_gold: 'Золотий',
                lcu_amber: 'Бурштиновий',
                lcu_orange: 'Помаранчевий',
                lcu_coral: 'Кораловий',
                lcu_red: 'Червоний',
                lcu_rose: 'Трояндовий',
                lcu_pink: 'Рожевий',
                lcu_fuchsia: 'Фуксія',
                lcu_purple: 'Пурпуровий',
                lcu_violet: 'Фіолетовий',
                lcu_indigo: 'Індиго',
                lcu_blue: 'Синій',
                lcu_sky: 'Блакитний',
                lcu_cyan: 'Ціановий',
                lcu_teal: 'Бірюзовий',
                lcu_chartreuse: 'Шартрез',
                lcu_spring: 'Весняний зелений',
                lcu_grass: 'Травʼяний',
                lcu_fern: 'Папоротевий',
                lcu_seafoam: 'Морська піна',
                lcu_pistachio: 'Фісташковий',
                lcu_lemon: 'Лимонний',
                lcu_canary: 'Канарковий',
                lcu_sunflower: 'Соняшниковий',
                lcu_saffron: 'Шафрановий',
                lcu_mustard: 'Гірчичний',
                lcu_honey: 'Медовий',
                lcu_tangerine: 'Мандариновий',
                lcu_peach: 'Персиковий',
                lcu_apricot: 'Абрикосовий',
                lcu_scarlet: 'Яскраво-червоний',
                lcu_vermilion: 'Кіноварний',
                lcu_cherry: 'Вишневий',
                lcu_raspberry: 'Малиновий',
                lcu_magenta: 'Маджента',
                lcu_blush: 'Пудрово-рожевий',
                lcu_lilac: 'Бузковий',
                lcu_mauve: 'Ліловий',
                lcu_grape: 'Виноградний',
                lcu_periwinkle: 'Барвінковий',
                lcu_azure: 'Лазуровий',
                lcu_cerulean: 'Блакитно-синій',
                lcu_turquoise: 'Бірюзовий',
                lcu_steel: 'Сталевий',
                lcu_ice: 'Крижано-блакитний',
                lcu_enabled_hint: 'Увімкніть або вимкніть оформлення.',
                lcu_background_hint: 'Оберіть темний фон для застосунку.',
                lcu_menu_color_hint: 'Оберіть окремий колір головного меню.',
                lcu_menu_background: 'Тло головного меню',
                lcu_menu_opacity: 'Насиченість кольору меню',
                lcu_menu_text_color: 'Колір тексту меню',
                lcu_menu_line: 'Межа головного меню',
                lcu_menu_line_color: 'Колір межі меню',
                lcu_menu_focus_color: 'Колір виділення меню',
                lcu_header_text_color: 'Колір тексту верхньої панелі',
                lcu_header_line_color: 'Колір лінії верхньої панелі',
                lcu_focus_color: 'Колір виділення елементів',
                lcu_surface_color: 'Колір панелей',
                lcu_row_title_color: 'Колір заголовків розділів',
                lcu_card_title_color: 'Колір назв фільмів',
                lcu_badge_color: 'Колір позначки якості',
                lcu_divider_color: 'Колір розділювачів',
                lcu_white: 'Білий',
                lcu_dark: 'Темний',
                lcu_selected_color: 'Обраний колір',
                lcu_theme_default: 'Використовувати тему фону',
                lcu_default: 'За замовчуванням',
                lcu_auto_contrast: 'Автоматичний контраст',
                lcu_none: 'Немає',
                lcu_small: 'Малий',
                lcu_wide: 'Широкий',
                lcu_opaque: 'Непрозорий',
                lcu_strong: 'Насичений',
                lcu_thin: 'Тонкий',
                lcu_bold: 'Товстий',
                lcu_subtle_line: 'Тонка лінія',
                lcu_color_line: 'Кольорова лінія',
                lcu_chips: 'Кольорові кнопки',
                lcu_plain: 'Звичайні кнопки',
                lcu_high_quality: 'Максимальна (w500)',
                lcu_standard_quality: 'Стандартна (w300)',
                lcu_normal: 'Стандартний',
                lcu_large: 'Великий',
                lcu_xlarge: 'Дуже великий',
                lcu_card_compact: 'Компактні',
                lcu_card_standard: 'Стандартні',
                lcu_card_large: 'Великі',
                lcu_compact: 'Компактний',
                lcu_balanced: 'Збалансований',
                lcu_spacious: 'Просторий',
                lcu_clear: 'Повністю прозорий',
                lcu_subtle: 'Легкий відтінок',
                lcu_solid: 'Переважно суцільний',
                lcu_square: 'Квадратний',
                lcu_soft: 'Мʼякий',
                lcu_round: 'Заокруглений'
            });
        }

        var appLanguage = Lampa.Storage && Lampa.Storage.field ?
            Lampa.Storage.field('language') || 'ru' : 'ru';
        var languageOptions = {
            auto: Lampa.Lang.translate('lcu_lang_auto', appLanguage),
            en: Lampa.Lang.translate('lcu_lang_en', appLanguage),
            ru: Lampa.Lang.translate('lcu_lang_ru', appLanguage),
            uk: Lampa.Lang.translate('lcu_lang_uk', appLanguage)
        };

        installColorPickerPreviews();
        apply4kPreference();

        registerShopMenu();
        Lampa.SettingsApi.addComponent({
            component: component,
            name: Lampa.Lang.translate('lcu_settings'),
            icon: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M4 5h16v10H4zM2 17h20v2H2zm7-10v6h2V7zm4 2v4h2V9z"/></svg>',
            after: 'interface'
        });

        function addParam(name, type, fallback, field, values, onRender) {
            var param = { name: 'lcu_' + name, type: type, default: fallback };
            if (values) param.values = values;
            var fieldData = {
                name: Lampa.Lang.translate('lcu_' + field)
            };
            if (field !== 'accent') {
                fieldData.description = Lampa.Lang.translate('lcu_' + field + '_hint');
            }
            Lampa.SettingsApi.addParam({
                component: component,
                param: param,
                field: fieldData,
                onRender: onRender,
                onChange: name === 'poster_quality' ? function () {
                    applyPosterQuality();
                    render();
                } : name === 'show_source_quality' ? function () {
                    applyCardQuality();
                    render();
                } : name === 'prefer_4k' ? function () {
                    apply4kPreference();
                    render();
                } : name === 'gradient_count' ? function () {
                    render();
                    updateGradientColorVisibility();
                } : name === 'language' ? function () {
                    render();
                    window.location.reload();
                } : render
            });
        }

        addParam('enabled', 'trigger', true, 'enabled');
        addParam('language', 'select', 'auto', 'language', languageOptions);
        addParam('accent', 'select', 'mint', 'accent', colorOptions());
        addParam('background', 'select', 'midnight', 'background', {
            midnight: Lampa.Lang.translate('lcu_midnight'),
            oled: Lampa.Lang.translate('lcu_oled'),
            plum: Lampa.Lang.translate('lcu_plum'),
            graphite: Lampa.Lang.translate('lcu_graphite'),
            navy: Lampa.Lang.translate('lcu_navy'),
            ocean: Lampa.Lang.translate('lcu_ocean'),
            arctic: Lampa.Lang.translate('lcu_arctic'),
            forest: Lampa.Lang.translate('lcu_forest'),
            jade: Lampa.Lang.translate('lcu_jade'),
            olive: Lampa.Lang.translate('lcu_olive'),
            bronze: Lampa.Lang.translate('lcu_bronze'),
            ember: Lampa.Lang.translate('lcu_ember'),
            ruby: Lampa.Lang.translate('lcu_ruby'),
            crimson: Lampa.Lang.translate('lcu_crimson'),
            rosewood: Lampa.Lang.translate('lcu_rosewood'),
            lavender: Lampa.Lang.translate('lcu_lavender'),
            iris: Lampa.Lang.translate('lcu_iris'),
            cobalt: Lampa.Lang.translate('lcu_cobalt'),
            royal: Lampa.Lang.translate('lcu_royal'),
            slate: Lampa.Lang.translate('lcu_slate'),
            storm: Lampa.Lang.translate('lcu_storm'),
            mocha: Lampa.Lang.translate('lcu_mocha'),
            obsidian: Lampa.Lang.translate('lcu_obsidian'),
            sapphire: Lampa.Lang.translate('lcu_sapphire'),
            petrol: Lampa.Lang.translate('lcu_petrol'),
            pine: Lampa.Lang.translate('lcu_pine'),
            burgundy: Lampa.Lang.translate('lcu_burgundy'),
            amethyst: Lampa.Lang.translate('lcu_amethyst'),
            copper: Lampa.Lang.translate('lcu_copper'),
            charcoal: Lampa.Lang.translate('lcu_charcoal'),
            rainbow: Lampa.Lang.translate('lcu_rainbow')
        });
        addParam('menu_background', 'select', 'surface', 'menu_background', {
            surface: Lampa.Lang.translate('lcu_menu_background_surface'),
            theme: Lampa.Lang.translate('lcu_menu_background_theme'),
            accent: Lampa.Lang.translate('lcu_menu_background_accent'),
            custom: Lampa.Lang.translate('lcu_selected_color'),
            transparent: Lampa.Lang.translate('lcu_menu_background_transparent')
        });
        addParam('menu_color', 'select', 'blue', 'menu_color', colorOptions());
        addParam('menu_opacity', 'select', 'opaque', 'menu_opacity', {
            subtle: Lampa.Lang.translate('lcu_subtle'),
            strong: Lampa.Lang.translate('lcu_strong'),
            opaque: Lampa.Lang.translate('lcu_opaque')
        });
        addParam('menu_text_color', 'select', 'auto', 'menu_text_color', textColorOptions());
        addParam('menu_line', 'select', 'subtle', 'menu_line', {
            none: Lampa.Lang.translate('lcu_none'),
            subtle: Lampa.Lang.translate('lcu_subtle_line'),
            accent: Lampa.Lang.translate('lcu_color_line')
        });
        addParam('menu_line_color', 'select', 'cyan', 'menu_line_color', colorOptions());
        addParam('menu_focus_color', 'select', 'mint', 'menu_focus_color', colorOptions());
        addParam('menu_width', 'select', 'standard', 'menu_width', {
            compact: Lampa.Lang.translate('lcu_compact'),
            standard: Lampa.Lang.translate('lcu_normal'),
            wide: Lampa.Lang.translate('lcu_wide')
        });
        addParam('menu_icon_size', 'select', 'standard', 'menu_icon_size', {
            small: Lampa.Lang.translate('lcu_small'),
            standard: Lampa.Lang.translate('lcu_normal'),
            large: Lampa.Lang.translate('lcu_large')
        });
        addParam('menu_shadow', 'select', 'soft', 'menu_shadow', {
            none: Lampa.Lang.translate('lcu_none'),
            soft: Lampa.Lang.translate('lcu_subtle'),
            strong: Lampa.Lang.translate('lcu_strong')
        });
        addParam('menu_dividers', 'trigger', false, 'menu_dividers');
        addParam('header_color', 'select', 'blue', 'header_color', colorOptions());
        addParam('header_opacity', 'select', 'opaque', 'header_opacity', {
            subtle: Lampa.Lang.translate('lcu_subtle'),
            strong: Lampa.Lang.translate('lcu_strong'),
            opaque: Lampa.Lang.translate('lcu_opaque')
        });
        addParam('header_text_color', 'select', 'auto', 'header_text_color', textColorOptions());
        addParam('header_line_color', 'select', 'cyan', 'header_line_color', colorOptions());
        addParam('header_height', 'select', 'standard', 'header_height', {
            compact: Lampa.Lang.translate('lcu_compact'),
            standard: Lampa.Lang.translate('lcu_normal'),
            tall: Lampa.Lang.translate('lcu_large')
        });
        addParam('header_actions', 'select', 'subtle', 'header_actions', {
            subtle: Lampa.Lang.translate('lcu_subtle'),
            chips: Lampa.Lang.translate('lcu_chips'),
            plain: Lampa.Lang.translate('lcu_plain')
        });
        addParam('corner_color', 'select', 'mint', 'corner_color', colorOptions());
        addParam('corner_width', 'select', 'standard', 'corner_width', {
            thin: Lampa.Lang.translate('lcu_thin'),
            standard: Lampa.Lang.translate('lcu_normal'),
            bold: Lampa.Lang.translate('lcu_bold')
        });
        addParam('poster_quality', 'select', 'high', 'poster_quality', {
            high: Lampa.Lang.translate('lcu_high_quality'),
            standard: Lampa.Lang.translate('lcu_standard_quality')
        });
        addParam('low_performance', 'trigger', false, 'low_performance');
        addParam('prefer_4k', 'trigger', false, 'prefer_4k');
        addParam('show_source_quality', 'trigger', true, 'show_source_quality');
        addParam('poster_backdrop', 'trigger', false, 'poster_backdrop');
        addParam('size', 'select', 'normal', 'size', {
            normal: Lampa.Lang.translate('lcu_normal'),
            large: Lampa.Lang.translate('lcu_large'),
            xlarge: Lampa.Lang.translate('lcu_xlarge')
        });
        addParam('menu', 'select', 'balanced', 'menu', {
            compact: Lampa.Lang.translate('lcu_compact'),
            balanced: Lampa.Lang.translate('lcu_balanced'),
            spacious: Lampa.Lang.translate('lcu_spacious')
        });
        addParam('menu_look', 'select', 'pill', 'menu_look', {
            pill: Lampa.Lang.translate('lcu_pill'),
            soft: Lampa.Lang.translate('lcu_menu_soft'),
            rail: Lampa.Lang.translate('lcu_rail')
        });
        addParam('header', 'select', 'clear', 'header', {
            clear: Lampa.Lang.translate('lcu_clear'),
            line: Lampa.Lang.translate('lcu_line_style'),
            solid: Lampa.Lang.translate('lcu_solid')
        });
        addParam('card_size', 'select', 'standard', 'card_size', {
            compact: Lampa.Lang.translate('lcu_card_compact'),
            standard: Lampa.Lang.translate('lcu_card_standard'),
            large: Lampa.Lang.translate('lcu_card_large')
        });
        addParam('card_info', 'trigger', true, 'card_info');
        addParam('row_title_color', 'select', 'default', 'row_title_color',
            colorOptionsWith('default', 'lcu_default'));
        addParam('card_title_color', 'select', 'default', 'card_title_color',
            colorOptionsWith('default', 'lcu_default'));
        addParam('badge_color', 'select', 'accent', 'badge_color',
            colorOptionsWith('accent', 'lcu_selected_color'));
        addParam('divider_color', 'select', 'default', 'divider_color',
            colorOptionsWith('default', 'lcu_default'));
        addParam('surface', 'select', 'clear', 'surface', {
            clear: Lampa.Lang.translate('lcu_clear'),
            subtle: Lampa.Lang.translate('lcu_subtle'),
            solid: Lampa.Lang.translate('lcu_solid')
        });
        addParam('surface_color', 'select', 'theme', 'surface_color',
            colorOptionsWith('theme', 'lcu_theme_default'));
        addParam('shape', 'select', 'soft', 'shape', {
            square: Lampa.Lang.translate('lcu_square'),
            soft: Lampa.Lang.translate('lcu_soft'),
            round: Lampa.Lang.translate('lcu_round')
        });
        addParam('focus', 'trigger', true, 'focus');
        addParam('focus_color', 'select', 'accent', 'focus_color',
            colorOptionsWith('accent', 'lcu_selected_color'));
        addParam('player', 'trigger', true, 'player');
        if (shopValue('gradient_owned', false)) {
            var gradientCounts = {
                '2': Lampa.Lang.translate('lcu_gradient_two'),
                '3': Lampa.Lang.translate('lcu_gradient_three')
            };
            if (shopValue('color_pack_owned', false)) {
                gradientCounts['4'] = Lampa.Lang.translate('lcu_gradient_four');
            }
            addParam('gradient_animated', 'trigger', true, 'gradient_animated');
            addParam('gradient_count', 'select', '2', 'gradient_count', gradientCounts);
            addParam('gradient_color_1', 'select', 'mint', 'gradient_color_1', solidColorOptions());
            addParam('gradient_color_2', 'select', 'cyan', 'gradient_color_2', solidColorOptions());
            addParam('gradient_color_3', 'select', 'violet', 'gradient_color_3',
                solidColorOptions(), function (item) {
                    item.toggle(Number(setting('gradient_count', '2')) >= 3);
                });
            if (shopValue('color_pack_owned', false)) {
                addParam('gradient_color_4', 'select', 'rose', 'gradient_color_4',
                    solidColorOptions(), function (item) {
                        item.toggle(Number(setting('gradient_count', '2')) === 4);
                    });
            }
        }
        startGiftSystem();
        startQuestSystem();
        render();
    }

    render();

    if (window.appready) {
        registerSettings();
    } else if (window.Lampa && Lampa.Listener && Lampa.Listener.follow) {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') registerSettings();
        });
    }
})();