<template>
  <footer class="bg-white text-gray-800 pt-16 w-full">

    <div class="max-w-screen-xl mx-auto px-4 lg:px-8">

      <div class="mb-10">
        <img src="/favicon.svg" alt="1FIT Logo" class="h-10 w-auto">
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
        <div>
        <h3 class="text-gray-900 font-bold mb-4 text-base">Сотрудничество</h3>
        <ul class="space-y-3 text-sm">
          <li><a href="/company" class="text-gray-600 hover:text-indigo-600 transition">Корпоративным клиентам</a></li>
          <li><a href="/partners" class="text-gray-600 hover:text-indigo-600 transition">Стать нашим партнером</a></li>
          <li><a href="/gyms" class="text-gray-600 hover:text-indigo-600 transition">Залы и студии</a></li>
          <li><a href="/faq" class="text-gray-600 hover:text-indigo-600 transition">FAQ</a></li>
        </ul>
      </div>

      <div>
        <h3 class="text-gray-900 font-bold mb-4 text-base">Документы</h3>
        <ul class="space-y-3 text-sm">
          <li><a href="/community-guidelines" class="text-gray-600 hover:text-indigo-600 transition">Правила 1Fit-сообщества</a></li>
          <li><a href="#" class="text-gray-600 hover:text-indigo-600 transition">Публичная оферта 1Fit Health</a></li>
          <li><a href="#" class="text-gray-600 hover:text-indigo-600 transition">Правила проведения исследования
              InBody</a></li>
          <li><a href="#" class="text-gray-600 hover:text-indigo-600 transition">Cогласие на сбор и обработку
              медицинских данных</a></li>
          <li><a href="#" class="text-gray-600 hover:text-indigo-600 transition">Публичная оферта PRO Subscription</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="text-gray-900 font-bold mb-4 text-base">Контакты</h3>
        <p class="text-gray-600 text-sm mb-2 font-semibold">+7(707)137 06 64</p>
        <p class="text-gray-600 text-sm mb-4">Алматы, БЦ 'VERUM', <br> Манбаева 151, 7-этаж</p>

        <div class="flex items-center">
          <a href="https://www.instagram.com/1fit.app/" aria-label="Instagram"><img src="/Instagram.svg" alt="Instagram"
              class="h-[60px] ml-[-3px]"></a>
          <a href="https://www.tiktok.com/@1fit.app" aria-label="TikTok"><img src="/tiktok.svg" alt="TikTok"
              class="h-[30px] ml-3"></a>
          <a href="https://api.whatsapp.com/send/?phone=77071371064" aria-label="WhatsApp"><img src="/Whatsapp.svg"
              alt="WhatsApp" class="h-[80px]"></a>
          <a href="https://t.me/fitkaif" aria-label="Telegram"><img src="/telegram.svg" alt="Telegram"
              class="h-[30px]"></a>
        </div>
      </div>

      <div class="flex flex-col gap-3">
        <h3 class="text-gray-900 font-bold mb-2 text-base">Приложения</h3>

        <a href="https://apps.apple.com/us/app/1fit" target="_blank"
          class="bg-black text-white w-full max-w-[180px] h-[50px] rounded-xl flex items-center justify-center gap-3 hover:opacity-80 transition shadow-md px-2 overflow-hidden">
          <img src="/apple.svg" alt="Apple" class="h-6 w-6 object-contain invert brightness-0 filter">
          <div class="flex flex-col items-start leading-none z-10">
            <span class="text-[9px] font-medium text-gray-300 block">Доступно в</span>
            <span class="text-[15px] font-bold block">App Store</span>
          </div>
        </a>

        <a href="https://play.google.com/store/apps/details?id=com.codebusters.onefit" target="_blank"
          class="bg-black text-white w-full max-w-[180px] h-[50px] rounded-xl flex items-center justify-center gap-3 hover:opacity-80 transition shadow-md px-2 overflow-hidden">
          <img src="/google-play.svg" alt="Google" class="h-6 w-6 object-contain">

          <div class="flex flex-col items-start leading-none z-10">
            <span class="text-[9px] font-medium text-gray-300 block">Доступно в</span>
            <span class="text-[15px] font-bold block">Google Play</span>
          </div>
        </a>

        <a href="https://appgallery.huawei.com/app/C105547431" target="_blank"
          class="bg-black text-white w-full max-w-[180px] h-[50px] rounded-xl flex items-center justify-center gap-3 hover:opacity-80 transition shadow-md px-2 overflow-hidden">
          <img src="/huawei.svg" alt="Huawei" class="h-6 w-6 object-contain">

          <div class="flex flex-col items-start leading-none z-10">
            <span class="text-[9px] font-medium text-gray-300 block">Доступно в</span>
            <span class="text-[15px] font-bold block">AppGallery</span>
          </div>
        </a>
      </div>

    </div>

    <div
      class="border-t border-gray-200 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 mb-10">
      <p class="mb-4 md:mb-0">
        Copyright © 1FIT, 2025. Все права защищены.
      </p>
      <div class="flex space-x-2 items-center">
        <img src="/visa.svg" alt="Visa" class="h-5">
        <img src="/mastercard.svg" alt="Mastercard" class="h-5">
      </div>
    </div>

    </div>
  </footer>
</template>

<script setup>

</script>