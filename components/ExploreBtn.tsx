'use client';

import Image from "next/image";
import posthog from "posthog-js";


const ExploreBtn = () => {
    return ( 
    <button 
        onClick={() => {
            console.log("click!");
            if (posthog.__loaded) posthog.capture("explore_events_clicked");
        }}
        id="explore-btn"
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-7 mx-auto block"
    >
        <a href="#events">
            Explore Events
            <Image src="/icons/arrow-down.svg" width={24} height={24} className="inline-block ml-2" alt="Arrow Down" />
        </a>
      
    </button>
  );
}
 
export default ExploreBtn;