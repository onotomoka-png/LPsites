export default function CTAButton() {
  return (
    <div className="w-full h-full flex items-center justify-center">
        {/* Container anchor is relative so we can position the shine effect inside */}
        <a
          className="relative bg-black hover:bg-gray-900 active:bg-gray-950 transition-colors duration-200 cursor-pointer inline-flex items-center justify-center rounded-[40px] py-4 overflow-hidden w-full min-w-[280px]"
          data-name="Button"
          href="https://docs.google.com/forms/d/e/1FAIpQLSdh3u10sJ8rWhcp1dd-4p-Fp3KA8greXZzOIpuZ480qqpU3Ig/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Shine effect */}
          <span className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <span
              className="shine block absolute w-[50px] h-[50px] -left-[100px] -top-[100px] rotate-[25deg]"
              style={{ background: 'linear-gradient(100deg, rgba(255,255,255,0) 10%, rgba(255,255,255,1) 100%, rgba(255,255,255,0) 0%)' }}
            />
          </span>

          {/* Button label */}
          <span className="relative z-10 font-['Noto_Sans_JP',sans-serif] font-bold text-[22px] text-white whitespace-nowrap select-none">
            今すぐ相談する
          </span>
        </a>

      {/* Keyframes for shine animation */}
      <style>{`
        @keyframes shiny {
          0% {
            transform: scale(0) rotate(25deg);
            opacity: 0;
          }
          50% {
            transform: scale(1) rotate(25deg);
            opacity: 1;
          }
          100% {
            transform: scale(50) rotate(25deg);
            opacity: 0;
          }
        }
        .shine {
          animation: shiny 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
