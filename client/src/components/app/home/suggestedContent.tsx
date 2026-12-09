import { ArrowRightCircle, Stars } from "lucide-react";
const suggestedContent = () => {
  const creators = [
    {
      name: "Mira stifuo",
      category: "Creator",
      profilePic:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Mira stifuo",
      category: "Creator",
      profilePic:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Mira stifuo",
      category: "Creator",
      profilePic:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  return (
    <div className="hidden xl:block w-80 shrink-0 self-start">
      <div className="sticky top-6 flex flex-col gap-5">
      <section className="bg-bgBlack text-white  p-4 rounded-2xl">
        <div className="h-8 w-8 flex items-center justify-center rounded-xl bg-subtitleText/30">
             <Stars size={20}/>
        </div>

        <div className="mt-8">
            <h3 className="uppercase tracking-widest text-[10px] text-bgWhite/25">Weekly signal</h3>
            <div className="gap-5 flex flex-col">
                <h2 className="text-2xl">The new language of quiet tailoring.</h2>
                <p className="text-bgWhite/25 text-xs">Explore 26 editor-picked looks making subtle structure feel new again.</p>
                <div className="flex gap-2 items-center text-xs">
                    Explore the look
                    <ArrowRightCircle size={15}/>
                </div>
            </div>
        </div>
       
      </section>
      <section className="bg-white p-4 rounded-2xl border-subtitleText/25 border">
        <h3 className="text-bgBlack font-sans mb-3 text-sm">People to watch</h3>
        <div>
          {creators.map((creator) => (
            <div className=" text-bgBlack flex items-center justify-between">
              <div className="flex gap-3 items-center py-2">
                <div>
                  <img
                    src={creator.profilePic}
                    className="rounded-full h-10 w-10 object-cover"
                    alt=""
                  />
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-medium">{creator.name}</p>
                  <span className="text-xs text-subtitleText">
                    {creator.category}
                  </span>
                </div>
              </div>
              <button className="bg-bgBlack text-white px-3 py-1 rounded-full text-xs">
                Follow{" "}
              </button>
            </div>
          ))}
        </div>
      </section>
      
    </div>
    </div>
    
  );
};

export default suggestedContent;
