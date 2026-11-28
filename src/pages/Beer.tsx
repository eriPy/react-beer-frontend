import { useState } from "react";
import AmberAle from "../components/AmberAle";
import BelgianAle from "../components/BelgianAle";
import IPA from "../components/IPA";
import Lager from "../components/Lager";
import PaleAle from "../components/PaleAle";
import Pilsner from "../components/Pilsner";
import Porter from "../components/Porter";
import Sour from "../components/Sour";
import Stout from "../components/Stout";
import WheatBeer from "../components/WheatBeer";

function Beer() {
    const [selectedBeer, setSelectedBeer] = useState<string | null>(null);

    const seeInformation = (beerName: string) => {
        setSelectedBeer(beerName);
    };

    const closeInformation = () => {
        setSelectedBeer(null);
    };

    return (
        <main>
            <header>
                <h1 className="main-title">
                    Welcome to Beer catalog
                </h1>
            </header>
            <div className="about-beer">
                <div className="beer-origin">
                    <section className="section-origin-title">
                        <h2>The Origin of Beer</h2>
                    </section>
                    <section className="section-origin-information">
                        <p className="origin-infomation">
                            Beer is one of the oldest alcoholic beverages in the world. Historians believe that ancient
                            civilizations in Mesopotamia first brewed beer over 5,000 years ago. They discovered fermentation 
                            by chance when wet grain began to ferment naturally. Eventually, beer became an essential part 
                            of daily life, nutrition, and culture.
                        </p>
                    </section>
                </div>
                <div className="beer-nowadays">
                    <section className="beer-nowadays-title">
                        <h2>Beer Nowadays</h2>
                    </section>
                    <section className="beer-nowadays-information">
                        <p className="nowadays-information">
                            Today, beer is a global industry with endless variety. 
                            Craft breweries have revolutionized the market by experimenting with new 
                            flavors and traditional techniques. 
                            Furthermore, sustainable brewing methods and non-alcoholic options are becoming increasingly 
                            popular among consumers worldwide.
                        </p>
                    </section>
                </div>
                <div className="general-information">
                    <section className="type-of-beers">
                        <h3 className="type-of-beers-title">Type of Beers</h3>
                        <ul className="beers-list">
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("lager")}>
                                        Lager
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("pilsner")}>
                                        Pilsner
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("pale ale")}>
                                        Pale Ale
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("ipa")}>
                                        IPA
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("stout")}>
                                        Stout
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("porter")}>
                                        Porter
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("wheat beer")}>
                                        Wheat Beer
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("sour")}>
                                        Sour
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("amber ale")}>
                                        Amber Ale
                                </button>
                            </li>
                            <li>
                                <button 
                                    className="button-content" onClick={() => seeInformation("belgian ale")}>
                                        Belgian Ale
                                </button>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
            {selectedBeer && (
                <div className="fullscreen-beer-info">
                    <button className="close-button" onClick={closeInformation}>X</button>
                    {selectedBeer === "lager" && <Lager />}
                    {selectedBeer === "pilsner" && <Pilsner />}
                    {selectedBeer === "pale ale" && <PaleAle />}
                    {selectedBeer === "ipa" && <IPA />}
                    {selectedBeer === "stout" && <Stout />}
                    {selectedBeer === "porter" && <Porter />}
                    {selectedBeer === "wheat beer" && <WheatBeer />}
                    {selectedBeer === "sour" && <Sour />}
                    {selectedBeer === "amber ale" && <AmberAle />}
                    {selectedBeer === "belgian ale" && <BelgianAle />}
                </div>
            )}
        </main>
    );
}

export default Beer;