<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Похоже, я сошёл с ума pt. 2</title>
    <link rel="stylesheet" href="styles.css">
    <meta name="darkreader-lock">
    <link rel="icon" type="image/x-icon" href="img/cover.jpg">
</head>
<body>
    <main>
        <!-- Меню -->
        <ul class="menu-bar">
            <li><span>File</span>
                <ul class="drop-menu border-simple"></ul>
            </li>
            <li><span>Lyrics</span>
                <ul class="drop-menu border-simple">
                    <li class="unclickable">Display Language</li>
                    <a onclick="changeLang('ru');">
                        <li><img src="img/gifs/flag_ru.gif" alt="">Русский</li>
                    </a>
                    <a onclick="changeLang('en');">
                        <li><img src="img/gifs/flag_en.gif" alt="">English</li>
                    </a>
                </ul>
            </li>
            <li><span>Socials</span>
                <ul class="drop-menu border-simple">
                    <a href="https://t.me/kuronami1409/505" target="_blank"><li><img src="img/gifs/logo_telegram.gif" alt="">Telegram</li></a>
                    <a href="https://soundcloud.com/kuronami1409/sets/pokhozhe-ya-soshyol-s-uma-pt-2" target="_blank"><li><img src="img/gifs/logo_sc.gif" alt="">Soundcloud</li></a>
                </ul>
            </li>
        </ul>

        <!-- Плеер -->
        <div class="window border-inside">
            <div class="window-title"><h2>new sylveon</h2></div>
            <div class="window-content border">
                <div class="album-cover">
                    <img src="img/cover.jpg" alt="">
                </div>
                <div class="player">
                    <div class="track-wrapper">
                        <div class="track-details border-inv-s">
                            <div class="track-details-inside marquee">
                                <div class="track-name">Ретро Плеер</div>
                            </div>
                        </div>
                        <div class="media">
                            <div class="slider_container">
                                <input type="range" min="0" max="100" value="0" class="seek_slider">
                            </div>
                        </div>
                    </div>
                    <div class="controls">
                        <button id="prev" class="retro-btn">&#9664;&#9664;</button>
                        <button id="play" class="retro-btn">&#9654;</button>
                        <button id="next" class="retro-btn">&#9654;&#9654;</button>
                    </div>
                </div>
                <audio id="audio" src="assets/audio/1. куронами - Озабоченный мудак.mp3"></audio>
            </div>
        </div>

        <!-- Ссылки на альбом -->
        <div class="window border-inside">    
            <div class="window-title"><h2>Похоже, я сошёл с ума pt. 2</h2></div>
            <div class="window-content border">
                <div class="content-buttons" id="stream">
                    <a class="article-btn" href="https://soundcloud.com/kuronami1409/sets/pokhozhe-ya-soshyol-s-uma-pt-2" target="_blank">
                        <img src="img/gifs/soun1.gif" alt=""> <span>Soundcloud</span>
                    </a>
                </div>
            </div>
        </div>
    </main>

    <script src="player.js"></script>
</body>
</html>
