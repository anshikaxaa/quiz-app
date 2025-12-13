import React from 'react';
import Image from 'next/image';

interface MainCanvasProps {
  children: React.ReactNode;
  showGif?: boolean;
  isFinalScore?: boolean;
}

export const MainCanvas: React.FC<MainCanvasProps> = ({ children, showGif = false, isFinalScore = false }) => {
  if (isFinalScore) {
    return (
      <div className="relative w-[1920px] h-[1080px] overflow-hidden bg-black">
        {/* Main Content card for final score */}
        <div
          className="absolute"
          style={{
            width: '2088px',
            height: '1160px',
            top: '-40px',
            left: '-84px',
            borderRadius: '42px',
            background: '#F4FDFF',
          }}
        >
          {/* Children content wrapper */}
          <div className="relative z-10 w-full h-full">
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-[1920px] h-[1080px] bg-background-sheet overflow-hidden">
      {/* Aurora gradient layer */}
      <div
        className="absolute w-[1920px] h-[1080px] bg-gradient-aurora backdrop-blur-global"
        style={{ top: 0, left: 0 }}
      />

      {/* Cloud overlay - positioned above aurora but behind main content */}
      <div
        className="absolute opacity-40"
        style={{
          top: '-147px',
          left: 0,
          width: '1920px',
          height: '1227px',
          zIndex: 1,
        }}
      >
        {/* Placeholder for cloud.png - user will replace */}
        <div className="w-full h-full bg-cloud-overlay" />
      </div>

      {/* Ellipses with blur */}
      <div
        className="absolute rounded-full"
        style={{
          width: '912px',
          height: '912px',
          top: '-294px',
          left: '-134px',
          background: '#86A5DF',
          opacity: 0.5,
          filter: 'blur(440px)',
          zIndex: 1,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '760px',
          height: '760px',
          top: '394px',
          left: '-147px',
          background: '#90E0EF',
          opacity: 0.5,
          filter: 'blur(440px)',
          zIndex: 1,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '933px',
          height: '933px',
          top: '-335px',
          left: '704px',
          background: '#00B4D8',
          opacity: 0.5,
          filter: 'blur(440px)',
          zIndex: 1,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '862px',
          height: '862px',
          top: '162px',
          left: '322px',
          background: '#0077B6',
          opacity: 1,
          filter: 'blur(440px)',
          zIndex: 1,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '862px',
          height: '1390px',
          top: '-134px',
          left: '1413px',
          background: '#CAF0F8',
          opacity: 1,
          filter: 'blur(440px)',
          zIndex: 1,
        }}
      />

      {/* Main Content card */}
      <div
        className="absolute backdrop-blur-main-content"
        style={{
          width: '1625px',
          height: '920px',
          top: '80px',
          left: '148px',
          borderRadius: '50px',
          border: '0.72px solid #FFFFFF',
          background: 'linear-gradient(112.86deg, rgba(255,255,255,0.4) -6.68%, rgba(255,255,255,0.12) 45.63%, rgba(255,255,255,0.4) 103.45%)',
          zIndex: 10,
        }}
      >
        {/* Content Container - matching exact specs */}
        <div
          className="absolute backdrop-blur-main-content"
          style={{
            width: '1625px',
            height: '920px',
            top: '0px',
            left: '0px',
            borderRadius: '50px',
            border: '0.72px solid #FFFFFF',
            background: 'linear-gradient(112.86deg, rgba(255,255,255,0.4) -6.68%, rgba(255,255,255,0.12) 45.63%, rgba(255,255,255,0.4) 103.45%)',
          }}
        >
          {/* Rectangle 1 (third rectangle) - positioned relative to main canvas coordinates */}
          {/* top: 112px from main canvas - 80px (Content Container top) = 32px */}
          {/* left: 189px from main canvas - 148px (Content Container left) = 41px */}
          <div
            className="absolute bg-rectangle-1-bg"
            style={{
              width: '1542px',
              height: '856px',
              top: '32px', // 112px from main canvas - 80px Content Container top
              left: '41px', // 189px from main canvas - 148px Content Container left
              borderRadius: '42px',
              zIndex: 1,
            }}
          />

          {/* Children content wrapper - positioned relative to Rectangle 1 */}
          <div
            className="relative z-10"
            style={{
              width: '1542px',
              height: '856px',
              top: '32px', // 112px from main canvas - 80px Content Container top
              left: '41px', // 189px from main canvas - 148px Content Container left
            }}
          >
            {children}
          </div>
        </div>
      </div>

      {/* Decorative "Best of Luck!" bubble */}
      {showGif && (
        <div
          className="absolute z-20"
          style={{
            width: '300px',
            height: '100px',
            top: '752.69px',
            left: '119.46px',
            transform: 'rotate(-3.5deg)',
          }}
          aria-hidden="true"
        >
          <div
            className="relative rounded-2xl"
            style={{
              width: '235px',
              minHeight: '56px',
              background: '#FFFFFF',
              border: '2px solid #3CABDA',
              boxShadow: '0px 6px 18px rgba(0,0,0,0.08)',
              padding: '8px 16px',
            }}
          >
            <p
              style={{
                fontFamily: 'Caveat Brush, cursive',
                fontWeight: 400,
                fontStyle: 'normal',
                fontSize: '32.73px',
                lineHeight: '19.64px',
                letterSpacing: '-0.82px',
                textAlign: 'center',
                color: '#15313D',
                margin: 0,
              }}
            >
              Best of Luck !
            </p>

            {/* Bubble tail */}
            <div
              style={{
                position: 'absolute',
                bottom: '-16px',
                left: '143px',
                width: 0,
                height: 0,
                borderLeft: '12px solid transparent',
                borderRight: '12px solid transparent',
                borderTop: '16px solid #3CABDA',
                filter: 'drop-shadow(0px 3px 6px rgba(0,0,0,0.08))',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-10px',
                left: '145px',
                width: 0,
                height: 0,
                borderLeft: '10px solid transparent',
                borderRight: '10px solid transparent',
                borderTop: '13px solid #FFFFFF',
              }}
            />
          </div>
        </div>
      )}

      {/* Cat paw GIF */}
      {showGif && (
        <div
          className="absolute z-20"
          style={{
            width: '173.4545px',
            height: '173.4545px',
            top: '794.55px',
            left: '240.55px',
          }}
        >
          <Image
            src="/assets/cat-paw.gif"
            alt="Cat paw waving with a speech bubble saying Best of Luck"
            width={174}
            height={174}
            className="object-contain"
            priority
          />
        </div>
      )}
    </div>
  );
};
