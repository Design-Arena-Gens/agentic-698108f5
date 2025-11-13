import styles from "./App.module.css";

function App() {
  return (
    <main className={styles.wrapper}>
      <h1 className={styles.title}>Farewell Flight</h1>
      <div className={styles.scene}>
        <svg viewBox="0 0 900 1600" role="img" aria-labelledby="farewellScene">
          <title id="farewellScene">
            Child saying goodbye with a raised hand while a parrot soars past a sunlit window.
          </title>
          <defs>
            <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8d3ff" />
              <stop offset="45%" stopColor="#ffe3c6" />
              <stop offset="100%" stopColor="#cfe6ff" />
            </linearGradient>
            <linearGradient id="frameGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#d1d6e6" />
            </linearGradient>
            <linearGradient id="skinGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f4caa4" />
              <stop offset="100%" stopColor="#dfb189" />
            </linearGradient>
            <linearGradient id="hairGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4a2d23" />
              <stop offset="100%" stopColor="#2f1c17" />
            </linearGradient>
            <linearGradient id="sweaterGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5d63f1" />
              <stop offset="100%" stopColor="#363fd0" />
            </linearGradient>
            <linearGradient id="parrotBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2cd6a4" />
              <stop offset="70%" stopColor="#17b66e" />
              <stop offset="100%" stopColor="#0f8c5a" />
            </linearGradient>
            <radialGradient id="sunGlow" cx="50%" cy="25%" r="55%">
              <stop offset="0%" stopColor="rgba(255, 220, 160, 0.9)" />
              <stop offset="100%" stopColor="rgba(255, 220, 160, 0)" />
            </radialGradient>
            <radialGradient id="tearGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="100%" stopColor="rgba(173,214,255,0.3)" />
            </radialGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="20" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="motionBlur" x="-20%" y="-20%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8 4" />
            </filter>
            <linearGradient id="wingGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7cf6d4" />
              <stop offset="100%" stopColor="#16a085" />
            </linearGradient>
            <radialGradient id="cheekGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 182, 193, 0.85)" />
              <stop offset="100%" stopColor="rgba(255, 182, 193, 0)" />
            </radialGradient>
          </defs>

          <rect x="60" y="140" width="780" height="1320" rx="60" fill="url(#frameGradient)" opacity="0.9" />
          <rect
            x="120"
            y="200"
            width="660"
            height="1080"
            rx="48"
            fill="url(#skyGradient)"
            stroke="#e2e4f0"
            strokeWidth="12"
          />
          <circle cx="450" cy="360" r="280" fill="url(#sunGlow)" opacity="0.65" />

          <g filter="url(#softGlow)" opacity="0.65">
            <circle cx="220" cy="860" r="90" fill="rgba(255, 255, 255, 0.55)" />
            <circle cx="680" cy="640" r="70" fill="rgba(255, 255, 255, 0.45)" />
            <circle cx="560" cy="1020" r="60" fill="rgba(255, 255, 255, 0.35)" />
          </g>

          <g id="child">
            <path
              d="M340 1235 C330 1090 310 970 320 840 C330 725 400 660 470 655 C540 650 600 700 610 805 C620 900 600 1100 590 1235 Z"
              fill="url(#sweaterGradient)"
              opacity="0.95"
            />
            <rect
              x="450"
              y="760"
              width="140"
              height="330"
              rx="50"
              fill="url(#sweaterGradient)"
              transform="rotate(-6 520 930)"
            />
            <path
              d="M345 980 C320 880 320 730 380 650 C430 590 520 575 565 620 C620 675 620 815 600 905 C580 990 490 1040 430 1050 C390 1055 360 1025 345 980 Z"
              fill="url(#skinGradient)"
              opacity="0.85"
            />
            <path
              d="M470 840 C460 790 425 700 440 645 C454 595 500 560 550 560 C610 560 655 600 668 650 C685 715 650 815 620 855 C600 880 560 900 520 900 C485 900 475 880 470 840 Z"
              fill="url(#skinGradient)"
              opacity="0.9"
            />
            <g id="face">
              <path
                d="M460 560 C420 550 380 570 355 615 C330 655 330 715 350 760 C370 805 410 838 455 845 C500 852 555 825 585 795 C620 760 630 705 618 660 C605 610 560 570 510 560 C495 557 475 558 460 560 Z"
                fill="url(#skinGradient)"
              />
              <path
                d="M360 620 C350 610 338 620 336 640 C332 680 340 750 375 800 C400 835 435 860 468 860 C420 835 390 735 360 620 Z"
                fill="url(#hairGradient)"
                opacity="0.95"
              />
              <path
                d="M618 660 C612 630 588 590 550 575 C520 565 485 565 458 572 C445 576 435 580 430 578 C460 540 520 525 565 540 C615 555 645 595 648 645 C650 670 642 700 628 725 C622 710 620 690 618 660 Z"
                fill="url(#hairGradient)"
              />
              <circle cx="415" cy="682" r="18" fill="#1a1a2a" />
              <circle cx="540" cy="695" r="19" fill="#1a1a2a" />
              <ellipse cx="409" cy="676" rx="8" ry="12" fill="rgba(255,255,255,0.7)" />
              <ellipse cx="533" cy="688" rx="8" ry="12" fill="rgba(255,255,255,0.7)" />
              <ellipse cx="543" cy="706" rx="17" ry="12" fill="rgba(77, 126, 193, 0.2)" />
              <ellipse cx="417" cy="694" rx="16" ry="11" fill="rgba(77, 126, 193, 0.2)" />
              <path
                d="M468 760 C500 770 525 768 545 750"
                stroke="#d48a6c"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />
              <circle cx="392" cy="720" r="24" fill="url(#cheekGradient)" opacity="0.5" />
              <circle cx="565" cy="735" r="26" fill="url(#cheekGradient)" opacity="0.45" />
              <ellipse cx="567" cy="738" rx="6" ry="14" fill="url(#tearGradient)" opacity="0.8" />
            </g>
            <path
              d="M356 905 C345 935 330 970 325 1005 C320 1040 332 1080 360 1095 C390 1110 430 1100 460 1085 C490 1070 520 1040 525 1010 C530 980 510 955 475 945 C430 930 387 880 356 905 Z"
              fill="url(#skinGradient)"
              opacity="0.95"
            />
            <path
              d="M330 955 C300 985 280 1040 290 1095 C295 1125 310 1150 335 1165 C365 1185 395 1185 420 1170 C435 1160 450 1145 455 1120 C460 1095 450 1070 430 1050 C405 1025 365 1015 330 955 Z"
              fill="url(#skinGradient)"
              opacity="0.8"
            />
            <path
              d="M450 1100 C440 1140 450 1180 480 1205 C520 1240 580 1260 620 1230 C650 1210 655 1170 640 1140 C620 1100 580 1080 545 1075 C510 1070 475 1080 450 1100 Z"
              fill="url(#sweaterGradient)"
              opacity="0.85"
            />
            <path
              d="M520 912 C505 890 500 860 500 830 C500 795 510 760 528 740 C555 710 600 705 635 715 C660 722 685 742 695 770 C700 788 700 808 692 825 C680 855 650 870 620 875 C585 880 545 870 520 912 Z"
              fill="url(#skinGradient)"
              opacity="0.8"
            />
            <path
              d="M580 785 C610 760 660 745 690 760 C720 775 735 815 732 850 C730 880 712 915 688 920 C660 925 630 900 600 890 C570 880 535 885 520 912 C520 875 544 820 580 785 Z"
              fill="url(#skinGradient)"
              opacity="0.78"
            />
            <path
              d="M550 818 C580 790 625 775 660 780 C680 783 700 800 705 820 C710 840 700 865 680 880 C660 895 630 900 600 890 C560 877 540 845 550 818 Z"
              fill="rgba(57, 70, 212, 0.75)"
            />
            <path
              d="M310 600 C305 650 330 720 360 760 C380 785 410 805 445 810 C470 813 500 808 520 792 C540 776 550 750 555 720 C560 685 555 640 535 610 C515 575 475 550 435 550 C390 552 330 560 310 600 Z"
              fill="url(#hairGradient)"
            />
          </g>

          <g id="parrot" transform="translate(560 520)">
            <g filter="url(#motionBlur)">
              <path
                d="M-100 120 C-60 80 -20 70 40 70 C110 70 170 110 210 160 C170 130 120 120 70 130 C20 140 -40 160 -100 120 Z"
                fill="rgba(124, 246, 212, 0.45)"
              />
              <path
                d="M-40 40 C-10 10 40 -10 90 5 C140 20 190 60 210 110 C170 70 120 50 70 55 C10 60 -40 90 -40 40 Z"
                fill="rgba(124, 246, 212, 0.3)"
              />
            </g>
            <path
              d="M-30 40 C-10 0 40 -20 90 -10 C140 0 185 40 205 90 C215 115 220 145 210 170 C200 200 175 220 145 225 C120 230 90 220 70 200 C50 180 40 150 30 120 C20 90 0 70 -30 40 Z"
              fill="url(#parrotBody)"
            />
            <path
              d="M160 110 C200 125 240 160 260 205 C230 170 190 145 150 135 C110 125 70 130 40 150 C60 115 110 90 160 110 Z"
              fill="url(#wingGradient)"
            />
            <path
              d="M110 180 C130 220 140 270 120 310 C100 350 60 370 25 355 C0 345 -10 315 -12 290 C-15 255 0 220 25 200 C50 180 85 170 110 180 Z"
              fill="url(#wingGradient)"
            />
            <path
              d="M35 65 C50 40 80 30 105 40 C135 55 155 90 155 120 C130 100 100 95 75 105 C50 115 35 140 15 160 C20 130 20 90 35 65 Z"
              fill="url(#parrotBody)"
              opacity="0.9"
            />
            <path
              d="M195 150 L240 155 L215 180 C200 195 180 205 165 190 C155 180 165 165 175 155 C182 149 190 148 195 150 Z"
              fill="#dd3a36"
            />
            <circle cx="145" cy="135" r="16" fill="#0b3f36" />
            <circle cx="149" cy="131" r="6" fill="#ffffff" />
          </g>

          <g id="particles" opacity="0.55">
            <circle cx="220" cy="260" r="8" fill="#ffffff" />
            <circle cx="280" cy="340" r="5" fill="#ffffff" />
            <circle cx="640" cy="320" r="7" fill="#ffffff" />
            <circle cx="700" cy="420" r="6" fill="#ffffff" />
            <circle cx="520" cy="260" r="4" fill="#ffffff" />
            <circle cx="360" cy="380" r="6" fill="#ffffff" />
            <circle cx="480" cy="420" r="5" fill="#ffffff" />
          </g>

          <rect
            x="120"
            y="200"
            width="660"
            height="1080"
            rx="48"
            fill="none"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="18"
          />
        </svg>
      </div>
      <p className={styles.caption}>
        A heartfelt goodbye captured in warm light: a child with a raised hand, eyes glistening, as a
        parrot streaks past the window leaving a luminous trail.
      </p>
    </main>
  );
}

export default App;
