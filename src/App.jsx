import qr from "./assets/qr.jpeg";

export default function LoveScrollSite() {

  const openWhen = [
    {
      title: "Open when you miss me",
      content:
        "There’s a high chance I’m missing you at the exact same moment. Probably replaying your voice in my head, smiling at something stupid you once said, or remembering how time disappears when we’re together. You became a habit I never want to break. The kind of person who makes 4 a.m. feel too early instead of too late. And if you’re missing me badly, close your eyes for a second and remember this: your hands around mine, my head near your chest, the silence between us that somehow still said everything. You feel like peace to me. And not many people get to become someone’s peace.",
    },

    {
      title: "Open when you feel like you need a hug",
      content:
        "If I were there right now, I’d pull you close without asking questions first. I’d let you rest for a while. No explaining. No pretending to be strong. You know what I love the most? The way your hands naturally find me. The way being close to you feels safe and dangerous at the same time. So imagine this hug carefully— my fingers in your hair, my cheek against yours, and me whispering, ‘you don’t have to carry everything alone.’ And maybe I’d stay there a little longer than necessary… because honestly, I never know how to keep my hands away from you either.",
    },

    {
      title: "Open when you hate me",
      content:
        "Maybe we fought. Maybe I disappointed you. Maybe loving me feels exhausting sometimes. But before anger convinces you that what we have means nothing, remember this: we were never fake.",
    },

    {
      title: "Open when you want to kiss me",
      content:
        "Then kiss me like you missed me for years. Kiss me the way your eyes already do when you look at me for too long.",
    },

    {
      title: "Open when you feel sad",
      content:
        "Come here for a second. I know life gets heavy sometimes. But please don’t be too harsh on yourself.",
    },

    {
      title: "Open when you want to be expressive",
      content:
        "Tell me everything. The messy thoughts. The overthinking. The soft things. I want the real version of you.",
    },

    {
      title: "Open when you like someone else",
      content:
        "I won’t lie and say this wouldn’t hurt me. It would. Deeply. But I’ll still wish happiness for you.",
    },

    {
      title: "Open when you genuinely feel that you love me",
      content:
        "Then come close and say it softly. Not perfectly. Just honestly.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5e6dc] via-[#d9b8a1] to-[#b88a72] text-[#4e342e] overflow-x-hidden">

      {/* Header */}
      <div className="text-center py-14 px-6">

        <h1 className="text-6xl md:text-7xl font-bold mb-5 tracking-wide">
          Love Scrolls
        </h1>

        <p className="text-2xl md:text-3xl max-w-3xl mx-auto leading-relaxed">
          A little corner filled with memories, songs and words meant only for you.
        </p>

      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-6 pb-16 space-y-10">

        {/* SONGS */}
        <details className="group bg-[#fff5ee]/60 backdrop-blur-md rounded-[35px] shadow-2xl p-8 border border-[#f5ebe0]/30">

          <summary className="cursor-pointer list-none text-4xl md:text-5xl font-semibold flex items-center justify-between">

            Songs

            <span className="group-open:rotate-45 transition-transform duration-300 text-5xl">
              +
            </span>

          </summary>

          <div className="mt-8 border-t border-[#d7ccc8]/30 pt-8">

            {/* QR */}
            <div className="flex justify-center mb-10">

              <div className="bg-black rounded-[35px] p-6 shadow-2xl text-center">

                <img
                  src={qr}
                  alt="QR Code"
                  className="w-[280px] md:w-[350px] rounded-2xl"
                />

                <p className="text-white text-3xl mt-5 font-light">
                  With love
                </p>

              </div>

            </div>

            {/* SONGS LIST */}
            <div className="space-y-5">

              {[
                "Until I Found You",
                "Perfect",
                "Night Changes",
                "Yellow",
                "Tum Se Hi",
                "I Wanna Be Yours",
              ].map((song, index) => (

                <div
                  key={index}
                  className="bg-[#e7c8b2]/70 p-6 rounded-3xl text-2xl shadow-lg hover:bg-[#d4ad95] transition-all duration-300"
                >
                  {song}
                </div>

              ))}

            </div>

          </div>

        </details>

        {/* MEMORIES */}
        <details className="group bg-[#fff5ee]/60 backdrop-blur-md rounded-[35px] shadow-2xl p-8 border border-[#f5ebe0]/30">

          <summary className="cursor-pointer list-none text-4xl md:text-5xl font-semibold flex items-center justify-between">

            Memories

            <span className="group-open:rotate-45 transition-transform duration-300 text-5xl">
              +
            </span>

          </summary>

          <div className="mt-8 border-t border-[#d7ccc8]/30 pt-8">

            {/* DRIVE LINK */}
            <div className="flex justify-center mb-10">

              <a
                href="https://drive.google.com/file/d/1mikZRNd4yKeSQXN6aLzGEoRI5k5HqNRu/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#e7c8b2]/70 hover:bg-[#d4ad95] transition-all duration-300 px-10 py-6 rounded-3xl text-2xl shadow-xl"
              >
                Open Memory Drive Link
              </a>

            </div>

            {/* MEMORIES LIST */}
            <div className="grid md:grid-cols-2 gap-6">

              {[
                "The first time we talked endlessly.",
                "That random late-night conversation we never wanted to end.",
                "Every small laugh that became my favorite sound.",
                "The moments that felt ordinary but became unforgettable.",
              ].map((memory, index) => (

                <div
                  key={index}
                  className="bg-[#e7c8b2]/70 rounded-3xl p-7 text-2xl shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  {memory}
                </div>

              ))}

            </div>

          </div>

        </details>

        {/* OPEN WHEN */}
        <section className="bg-[#fff5ee]/60 backdrop-blur-md rounded-[35px] shadow-2xl p-8 border border-[#f5ebe0]/30">

          <h2 className="text-4xl md:text-5xl font-semibold mb-8 border-b border-[#d7ccc8]/40 pb-4">
            Open When You Feel Like...
          </h2>

          <div className="space-y-6">

            {openWhen.map((item, index) => (

              <details
                key={index}
                className="group bg-[#e7c8b2]/70 rounded-3xl overflow-hidden shadow-lg"
              >

                <summary className="cursor-pointer list-none p-7 text-2xl md:text-3xl font-medium flex items-center justify-between hover:bg-[#d4ad95] transition-all duration-300">

                  {item.title}

                  <span className="group-open:rotate-45 transition-transform duration-300 text-4xl">
                    +
                  </span>

                </summary>

                <div className="p-8 text-2xl leading-10 text-[#4a2f27] border-t border-[#d7ccc8]/20 bg-[#f2ddd0]/60">

                  {item.content}

                </div>

              </details>

            ))}

          </div>

        </section>

        {/* LIKE / DISLIKE */}
        <section className="bg-[#fff5ee]/60 backdrop-blur-md rounded-[35px] shadow-2xl p-8 border border-[#f5ebe0]/30">

          <h2 className="text-4xl md:text-5xl font-semibold mb-8 border-b border-[#d7ccc8]/40 pb-4">
            Like / Dislike
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Likes */}
            <div className="bg-[#e7c8b2]/70 p-7 rounded-3xl shadow-lg">

              <h3 className="text-3xl mb-5 font-semibold">
                Likes
              </h3>

              <ul className="space-y-4 text-2xl">
                <li>• Your smile</li>
                <li>• Your random texts</li>
                <li>• Late night talks</li>
                <li>• Your voice when you’re sleepy</li>
                <li>• Every tiny effort you make</li>
              </ul>

            </div>

            {/* Dislikes */}
            <div className="bg-[#e7c8b2]/70 p-7 rounded-3xl shadow-lg">

              <h3 className="text-3xl mb-5 font-semibold">
                Dislikes
              </h3>

              <ul className="space-y-4 text-2xl">
                <li>• When you doubt yourself</li>
                <li>• Seeing you sad</li>
                <li>• Distance between us</li>
                <li>• When we stop talking suddenly</li>
                <li>• Days that feel empty without you</li>
              </ul>

            </div>

          </div>

          {/* FEELINGS GRAPH */}
          <div className="mt-12 bg-[#e7c8b2]/70 rounded-[35px] p-8 shadow-xl">

            <h3 className="text-4xl font-semibold mb-10 text-center">
              Feelings Graph
            </h3>

            <div className="space-y-8">

              {[
                { label: "Hate", value: "10%", width: "10%" },
                { label: "Love", value: "42%", width: "42%" },
                { label: "Like", value: "98%", width: "98%" },
                { label: "Care", value: "100%", width: "100%" },
                { label: "Wanna Be Yours", value: "110%", width: "100%" },
                { label: "Miss You", value: "200%", width: "100%" },
              ].map((item, index) => (

                <div key={index}>

                  <div className="flex justify-between text-2xl mb-2">
                    <span>{item.label}</span>
                    <span>{item.value}</span>
                  </div>

                  <div className="w-full bg-[#f5e6dc] rounded-full h-8 overflow-hidden">

                    <div
                      className="bg-[#6d4c41] h-8 rounded-full"
                      style={{ width: item.width }}
                    ></div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>

      </div>

      {/* FOOTER */}
      <footer className="text-center py-8 text-xl border-t border-[#d7ccc8]/20 bg-[#f2ddd0]/60">
        Made with love, warmth, and memories
      </footer>

    </div>
  );
}