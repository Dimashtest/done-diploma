<template>
  <section class="relative text-white md:py-24
                  rounded-[20px] mt-[1em] ml-3 mr-3 overflow-hidden
                  bg-cover bg-center" :style="{ backgroundImage: `url('/hero.jpg')` }">

    <div class="max-w-screen-xl mx-auto lg:px-4 
                md:grid md:grid-cols-2 md:gap-x-8 
                relative z-10 
                
                /* 🚀 Сдвигаем всю сетку влево (при уменьшении масштаба rem пропорционально уменьшается) */
                lg:ml-[-3rem]">

      <div class="flex flex-col justify-center 
                  text-center md:text-left 
                  xl:pl-[100px]">

        <h1 class="lg:text-5xl font-semibold leading-tight mb-4">
          Абонемент на все <br> виды спорта
        </h1>
        <p class="text-lg md:text-xl mb-8 text-gray-200 max-w-md md:max-w-full mx-auto md:mx-0">
          Йога, плавание, фитнес, тенниc и ещё десятки занятий в одном приложении
        </p>

        <button class="bg-white text-blue-700 font-bold py-3 px-8 rounded-full 
                       shadow-lg hover:bg-gray-100 transition-colors duration-300 w-fit 
                       mx-auto md:mx-0">
          Скачать приложение
        </button>

        <div class="mt-12 flex items-center justify-center  md:justify-start space-x-3">
          <img src="/psheno.svg" alt="Forbes Badge" class="w-8 h-8 scale-x-[-1]">
          <p class="text-sm font-medium leading-snug text-orange-400">Forbes Top-30 <br> мобильных приложений</p>
          <img src="/psheno.svg" alt="Forbes Badge" class="w-8 h-8">
        </div>
      </div>

    </div>
  </section>
</template>