.ticker {
    position: sticky;
    top: 0;
    z-index: 20;
    overflow: hidden;
    height: 100px;
    background: #000;
    border-bottom: 1px solid rgba(214,181,109,.25);
}

.ticker-track {
    display: flex;
    width: max-content;
    height: 100%;
    animation: bannerSlide 22s linear infinite;
}

.ticker-group {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 12px;
    padding-right: 12px;
}

.ticker-group img {
    width: 460px;
    height: 90px;
    object-fit: cover;
    object-position: center 48%;
    display: block;
    border-radius: 8px;
}

@keyframes bannerSlide {
    from {
        transform: translateX(0);
    }
    to {
        transform: translateX(-50%);
    }
}

.ticker:hover .ticker-track {
    animation-play-state: paused;
}

@media(max-width:550px) {
    .ticker {
        height: 80px;
    }

    .ticker-group img {
        width: 340px;
        height: 72px;
    }
}
