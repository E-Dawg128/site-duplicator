
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import mealPrepSubscriptionAsset from "@/assets/meal-prep-subscriptions.PNG.asset.json";
import weeklyMenuAsset from "@/assets/menu_12-20-26-26.PNG.asset.json";
import christmasMenuAsset from "@/assets/Christmas_packages.PNG.asset.json";
import winterTrialsAsset from "@/assets/Winter_trials_26.PNG.asset.json";
import januarySpecialsAsset from "@/assets/Jan-27_meal-prep-specials.PNG.asset.json";


const MenuSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeMenuIndex, setActiveMenuIndex] = useState(0);

  const mealPrepImage = {
      src: mealPrepSubscriptionAsset.url,
      alt: "Rave Bae Eats Meal Prep Subscription Program - Weekly, Biweekly, Couples, Family and Monthly Plans",
      title: "Meal Prep Subscription Program"
    };

  const weeklyMenuImage = {
    src: weeklyMenuAsset.url,
    alt: "Rave Bae This Week's Meal Prep Menu - Menu 1 and Menu 2",
    title: "THIS WEEK'S MENU"
  };

  const fallSpecialsImage = {
    src: christmasMenuAsset.url,
    alt: "Rave Bae Christmas Specials Menu - Pre-order until Dec 20th",
    title: "Christmas Specials"
  };

  const winterTrialsImage = {
    src: winterTrialsAsset.url,
    alt: "Rave Bae Winter Trial Specials - 5 Meal, 8 Meal and 1 Month Trials",
    title: "WINTER TRIAL SPECIALS"
  };

  const januarySpecialsImage = {
    src: januarySpecialsAsset.url,
    alt: "Rave Bae January 2027 Meal Prep Specials - Weekly, Biweekly, Monthly and Couples Plans",
    title: "JANUARY 2027 MEAL PREP SPECIALS"
  };

  const allMenuImages = [fallSpecialsImage, winterTrialsImage, januarySpecialsImage, weeklyMenuImage, mealPrepImage];
  const activeMenu = allMenuImages[activeMenuIndex];




  const openModal = (index: number) => {
    setActiveMenuIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const nextMenu = () => {
    setActiveMenuIndex((prev) => 
      prev === allMenuImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevMenu = () => {
    setActiveMenuIndex((prev) => 
      prev === 0 ? allMenuImages.length - 1 : prev - 1
    );
  };

  return (
    <>
      <section id="menu" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-foreground">
            Our Menus
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Explore our delicious meal prep and catering options. Click on any menu to view it in full screen.
          </p>
          
          {/* Row 1: specials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Christmas Specials */}
            <div className="flex flex-col gap-3">
            <Card 
              className="hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden md:flex md:flex-col md:grow"
              onClick={() => openModal(0)}
            >
              <CardContent className="p-0 md:flex-grow md:flex md:flex-col md:justify-center md:items-center">
                <div className="p-4 pb-2">
                  <h3 className="text-lg font-bold text-center text-foreground whitespace-pre-line">
                    {"CHRISTMAS SPECIALS\nPRE-ORDER UNTIL DEC 20th*"}
                  </h3>
                </div>
                <div className="relative">
                  <img
                    src={fallSpecialsImage.src}
                    alt={fallSpecialsImage.alt}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-sm font-medium text-foreground">Click to view full size</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-center text-muted-foreground">
              * orders placed after Dec 20th subject to additional express charges and are subject to availability
            </p>
            </div>

            {/* Winter Trial Specials */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 pb-2">
                  <h3 className="text-lg font-bold text-center text-foreground">
                    {winterTrialsImage.title}
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  className="group relative block h-auto w-full overflow-hidden rounded-none p-0"
                  onClick={() => openModal(1)}
                  aria-label="View Winter Trial Specials full size"
                >
                  <img
                    src={winterTrialsImage.src}
                    alt={winterTrialsImage.alt}
                    className="w-full h-auto transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </Button>
              </CardContent>
            </Card>

            {/* January 2027 Meal Prep Specials */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 pb-2">
                  <h3 className="text-lg font-bold text-center text-foreground">
                    {januarySpecialsImage.title}
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  className="group relative block h-auto w-full overflow-hidden rounded-none p-0"
                  onClick={() => openModal(2)}
                  aria-label="View January 2027 Meal Prep Specials full size"
                >
                  <img
                    src={januarySpecialsImage.src}
                    alt={januarySpecialsImage.alt}
                    className="w-full h-auto transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Row 2: recurring menus */}
          <div className="flex flex-col md:flex-row md:justify-center gap-8 max-w-7xl mx-auto mt-8">
            {/* Weekly Special Menu */}
            <Card className="hover:shadow-xl transition-all duration-300 overflow-hidden md:w-[calc((100%-4rem)/3)] md:shrink-0">
              <CardContent className="p-0">
                <div className="p-6 pb-4">
                  <h3 className="text-2xl font-bold text-center text-foreground mb-2">
                    THIS WEEK'S MENU
                  </h3>
                  <p className="text-sm text-center text-muted-foreground whitespace-pre-line">
                    {"DELIVERIES: DECEMBER 21st-23rd\n\nLooking for something different? Custom menus are available!\n\nContact us to place your order or inquire about a custom meal prep plan."}
                  </p>
                </div>
                <div className="px-6 pb-6">
                  <div
                    className="relative cursor-pointer group overflow-hidden rounded-lg"
                    onClick={() => openModal(3)}
                  >
                    <img
                      src={weeklyMenuImage.src}
                      alt={weeklyMenuImage.alt}
                      className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full">
                        <span className="text-sm font-medium text-foreground">Click to view full size</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Meal Prep Menu */}
            <Card 
              className="hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden md:flex md:flex-col md:w-[calc((100%-4rem)/3)] md:shrink-0"
              onClick={() => openModal(4)}
            >
              <CardContent className="p-0 md:flex-grow md:flex md:flex-col md:justify-center md:items-center">
                <div className="p-4 pb-2">
                  <h3 className="text-lg font-semibold text-center text-foreground">{mealPrepImage.title}</h3>
                </div>
                <div className="relative">
                  <img
                    src={mealPrepImage.src}
                    alt={mealPrepImage.alt}
                    className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-sm font-medium text-foreground">Click to view full size</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>


        </div>
      </section>

      {/* Modal */}
      {isModalOpen && activeMenu && (
        <div role="dialog" aria-modal="true" aria-label={activeMenu.title} className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4 overflow-auto">
          <div className="relative w-full max-w-7xl h-[85vh] max-h-[85vh] flex items-center justify-center">
            {/* Close button */}
            <Button
              onClick={closeModal}
              variant="outline"
              size="icon"
              aria-label="Close menu"
              className="absolute top-4 right-4 z-10 bg-background/90 hover:bg-background"
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Navigation arrows */}
            <Button
              onClick={prevMenu}
              variant="outline"
              size="icon"
              aria-label="Previous menu"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-background/90 hover:bg-background"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <Button
              onClick={nextMenu}
              variant="outline"
              size="icon"
              aria-label="Next menu"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-background/90 hover:bg-background"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Menu image */}
            <img
              src={activeMenu.src}
              alt={activeMenu.alt}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default MenuSection;
