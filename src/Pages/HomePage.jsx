import Header from '../Components/Header'
import Navbar from '../Components/Navbar'
import watches from "../assets/watches.webp"
import leftWatches from "../assets/leftWatches.png"
import heroVideo from "../assets/vedio2.mp4"
import heroVideoAlt from "../assets/vedio3.mp4"
import { FiHeart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useTranslation } from 'react-i18next';
import watch1 from '../assets/watch1.PNG'
import watch2 from '../assets/watch2.PNG'
import watch3 from '../assets/watch3.PNG'
import watch4 from '../assets/watch4.PNG'
import watch5 from '../assets/watch5.PNG'
import watch8 from '../assets/watch8.PNG'
import watch9 from '../assets/watch9.PNG'
import watch10 from '../assets/watch10.PNG'
import roundedImage5 from "../assets/roundedImage5.png"
import roundedImage from "../assets/roundedImage.png"
import roundedImage2 from "../assets/roundedImage2.png"
import roundedImage3 from "../assets/roundedImage3.png"
import roundedImage4 from "../assets/roundedImage4.png"
import roundedImage6 from "../assets/roundedImage6.png"
import roundedImagePromo from "../assets/roundedImagePromo.png"

const watchProducts = [
  {
    id: 1,
    nameKey: "home.products.classicLeatherWatch.name",
    descriptionKey: "home.products.classicLeatherWatch.description",
    price: "$89.00",
    rating: 5,
    reviews: 121,
    image: watch1,
  },
  {
    id: 2,
    nameKey: "home.products.silverChronographWatch.name",
    descriptionKey: "home.products.silverChronographWatch.description",
    price: "$159.00",
    rating: 5,
    reviews: 96,
    image: watch2,
  },
  {
    id: 3,
    nameKey: "home.products.roseGoldMeshWatch.name",
    descriptionKey: "home.products.roseGoldMeshWatch.description",
    price: "$129.00",
    rating: 4,
    reviews: 84,
    image: watch3,
  },
  {
    id: 4,
    nameKey: "home.products.blackSteelDiverWatch.name",
    descriptionKey: "home.products.blackSteelDiverWatch.description",
    price: "$199.00",
    rating: 5,
    reviews: 137,
    image: watch4,
  },
  {
    id: 5,
    nameKey: "home.products.radoLuxuryGoldCoating.name",
    descriptionKey: "home.products.radoLuxuryGoldCoating.description",
    price: "$74.00",
    rating: 5,
    reviews: 112,
    image: watch5,
  },
  {
    id: 6,
    nameKey: "home.products.silverMeshWatch.name",
    descriptionKey: "home.products.silverMeshWatch.description",
    price: "$59.00",
    rating: 4,
    reviews: 73,
    image: watch10,
  },

  {
    id: 8,
    nameKey: "home.products.smartFitnessWatch.name",
    descriptionKey: "home.products.smartFitnessWatch.description",
    price: "$119.00",
    rating: 4,
    reviews: 91,
    image: watch8,
  },
  {
    id: 9,
    nameKey: "home.products.goldBraceletWatch.name",
    descriptionKey: "home.products.goldBraceletWatch.description",
    price: "$189.00",
    rating: 5,
    reviews: 105,
    image: watch9,
  },
];


const watchCategories = [
  {
    id: "own-your-time",
    title: "Own Your Time",
   image: roundedImagePromo,
  },
  {
    id: "men-formal",
    title: "Men Formal",
    image: roundedImage3,
    bg: "bg-[#d7d7d7]",
  },
  {
    id: "men-sports",
    title: "Men Sports",
    image: roundedImage2,
    bg: "bg-[#bfa8a5]",
  },
  {
    id: "female-fancy",
    title: "Female Fancy",
    image: roundedImage,
    bg: "bg-[#d0b28e]",
  },
  {
    id: "female-bracelets",
    title: "Female Bracelets",
    image: roundedImage4,
    bg: "bg-[#d3bb9b]",
  },
  {
    id: "smart-watches",
    title: "Smart Watches",
    image: roundedImage5,
    bg: "bg-[#bfc3c4]",
  },
  {
    id: "couple-watches",
    title: "Couple Watches",
    image: roundedImage6,
    bg: "bg-[#111111]",
  },
];
const HomePage = () => {
  const { t, i18n } = useTranslation();
  const isArabic = (i18n.resolvedLanguage || i18n.language).startsWith("ar");
  const heroBackgroundImage = isArabic ? leftWatches : watches;
  const heroBackgroundVideo = isArabic ? heroVideoAlt : heroVideo;
  return (
    <div>
      <Header />
      <Navbar />
      <main className='bg-[#111111] pb-8 pt-7'>
        {/* PREVIOUS STATIC IMAGE SECTION
        <div
          className='w-[1300px]  mt-6 h-[500px] bg-left rounded-2xl mx-auto flex  '
          style={{
            backgroundImage: `url(${heroBackgroundImage})`,
          }}
        >
        </div>
        */}

        {/* VIDEO HERO SECTION */}
        <section className='relative mx-auto h-[565px] w-[calc(100%-3rem)] max-w-[1366px] overflow-hidden rounded-[36px] bg-black shadow-[0_28px_80px_rgba(0,0,0,0.55)]'>
          <video
            className={`absolute inset-0 h-full w-full object-cover ${isArabic ? "scale-x-[-1]" : ""}`}
            src={heroBackgroundVideo}
            poster={heroBackgroundImage}
            autoPlay
            mutedc
            loop
            playsInline
            preload="metadata"
            onLoadedMetadata={(event) => {
              event.currentTarget.playbackRate = 0.65;
            }}
            aria-hidden="true"
          />
          

          <div className='absolute inset-0 bg-black/65'></div>
          <div className='absolute inset-0 bg-gradient-to-r from-black/95 via-black/72 to-black/25'></div>
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(255,255,255,0.18),transparent_28%),linear-gradient(115deg,rgba(20,83,45,0.34),transparent_48%)] animate-[heroGlow_7s_ease-in-out_infinite]'></div>
          <div className='absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-black/80 to-transparent'></div>

          <div className='relative z-10 flex h-full items-center px-10 sm:px-16 lg:px-44'>
            <div className='max-w-[610px] animate-[heroSlideUp_800ms_ease-out_both] text-white'>
              <div className='flex items-center gap-3 text-[76px] font-black leading-none tracking-normal sm:text-[92px]'>
                <span>OWN</span>
                <span className='flex flex-col items-center text-[34px] font-black leading-none sm:text-[42px]'>
                  <span className='h-1 w-full bg-white'></span>
                  <span>YOUR</span>
                  <span className='h-1 w-full bg-white'></span>
                </span>
                <span>TIME</span>
              </div>

              <div className='mt-3 flex items-end gap-4 text-white'>
                <span className='text-[58px] font-light uppercase leading-none sm:text-[68px]'>UPTO</span>
                <span className='text-[64px] font-black leading-none sm:text-[76px]'>40%</span>
                <span className='text-[58px] font-light uppercase leading-none sm:text-[68px]'>OFF</span>
              </div>
            </div>
          </div>

          <div className='absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3'>
            <span className='h-1 w-28 rounded-full bg-white'></span>
            <span className='h-1 w-12 rounded-full bg-white/45'></span>
          </div>
        </section>
      </main>

      {/* CATEGORY SECTION */}
      <section className='mx-auto flex w-[calc(100%-2rem)] max-w-[1180px] items-start justify-between gap-7 overflow-x-auto py-8'>
        {watchCategories.map((category) => (
          <button key={category.id} className='group flex min-w-[130px] flex-col items-center gap-3 text-center'>
            <div className='flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-transparent shadow-[0_16px_35px_rgba(0,0,0,0.12)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_45px_rgba(0,0,0,0.18)]'>
              {category.type === "promo" ? (
                <div className='flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#555555,#111111_72%)] px-3 text-white'>
                  <div className='flex items-center gap-1 text-[20px] font-black leading-none'>
                    <span>OWN</span>
                    <span className='flex flex-col items-center text-[8px] font-black leading-none'>
                      <span className='h-[1px] w-full bg-white'></span>
                      <span>YOUR</span>
                      <span className='h-[1px] w-full bg-white'></span>
                    </span>
                    <span>TIME</span>
                  </div>
                  <p className='mt-1 text-[16px] font-light leading-none'>UPTO <span className='font-black'>40%</span> OFF</p>
                </div>
              ) : (
                <img
                  src={category.image}
                  alt={category.title}
                  className='h-full w-full rounded-full object-cover transition duration-300 group-hover:scale-105'
                />
              )}
            </div>
            <p className='text-sm font-bold text-black'>{category.title}</p>
          </button>
        ))}
      </section>

      {/* PREVIOUS SELECT FIELD DROPDOWN SECTION
      <div className='flex justify-around  my-6'>
        <div className='flex gap-4'>
          <SelectField
            name="watchType"
            placeholder={t("home.filters.watchType")}
            control={control}
            isSearchable={false}
            options={watchOptions}
            variant="dropdownSection"
          />

          <SelectField
            name="price"
            placeholder={t("home.filters.price")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />

          <SelectField
            name="review"
            placeholder={t("home.filters.review")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />
          <SelectField
            name="color"
            placeholder={t("home.filters.color")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />
          <SelectField
            name="material"
            placeholder={t("home.filters.material")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />
          <SelectField
            name="offer"
            placeholder={t("home.filters.offer")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />
          <SelectField
            name="allfilter"
            placeholder={t("home.filters.allFilters")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />
        </div>
        <div>
          <SelectField
            name="sortby"
            placeholder={t("home.filters.sortBy")}
            control={control}
            isSearchable={false}
            // options={watchOptions}
            variant="dropdownSection"
          />
        </div>

      </div>
      */}
      {/* PRODUCTS */}
      <section className='w-[1300px] mx-auto mb-16'>
        <h1 className='mb-8 text-3xl font-bold'>{t("home.productsTitle")}</h1>

        <div className='grid grid-cols-4 items-stretch gap-6'>
          {watchProducts.map((product) => (
            <div key={product.id} className='flex h-full min-h-[455px] flex-col'>
              <div className='relative flex h-[300px] w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100 p-6'>
                <button className='absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-sm hover:text-green-900'>
                  <FiHeart />
                </button>

                <img
                  src={product.image}
                  alt={t(product.nameKey)}
                  className='max-h-[230px] w-full max-w-[230px] object-contain'
                />
              </div>

              <div className='mt-3 flex min-h-[48px] items-start justify-between gap-4'>
                <h2 className='text-base font-bold leading-snug text-gray-950'>{t(product.nameKey)}</h2>
                <p className='shrink-0 text-sm font-bold text-gray-950'>{product.price}</p>
              </div>

              <p className='mt-2 min-h-[34px] text-xs font-medium leading-relaxed text-gray-600'>{t(product.descriptionKey)}</p>

              <div className='mt-3 flex items-center gap-1'>
                {Array.from({ length: 5 }).map((_, index) => (
                  <FaStar
                    key={index}
                    className={index < product.rating ? 'text-green-600' : 'text-gray-300'}
                    size={13}
                  />
                ))}
                <span className='ml-1 text-xs font-medium text-gray-700'>({product.reviews})</span>
              </div>

              <button className='mt-2 w-fit rounded-full border border-gray-900 px-6 py-2 text-xs font-bold text-gray-900 transition hover:bg-green-900 hover:text-white'>
                {t("home.addToCart")}
              </button>
            </div>
          ))}
        </div>
      </section>



      {/* MAGAZINE */}
    <div >
      <h1 className='   text-center text-4xl font-bold'>MAGAZINE</h1>
    </div>



    </div>
  )
}

export default HomePage
