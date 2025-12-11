<template>
  <section class="max-w-screen-xl mx-auto px-4 lg:px-8 mt-16 md:mt-24 mb-20">
    
    <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 text-center">
      Как спорт влияет на работу компании
    </h2>
    
    <div class="bg-gradient-to-br from-indigo-500 to-blue-600 
                p-8 md:p-12 rounded-[40px] relative overflow-hidden text-white 
                min-h-[500px] flex items-center justify-between">
      
      <div class="md:w-1/3 flex flex-col space-y-6 z-20 relative">
        
        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-semibold flex items-center space-x-2 w-max shadow-md">
          <span class="text-yellow-400">⚡</span>
          <span>Меньше стресса</span>
        </div>
        
        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-semibold flex items-center space-x-2 w-max shadow-md">
          <span class="text-pink-400">🧠</span>
          <span>Появляется фокус</span>
        </div>

        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-semibold flex items-center space-x-2 w-max shadow-md">
          <span class="text-purple-400">😴</span>
          <span>Улучшается сон</span>
        </div>

        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full font-semibold flex items-center space-x-2 w-max shadow-md">
          <span class="text-green-400">🔋</span>
          <span>Больше энергии</span>
        </div>
        
      </div>

      <div class="absolute inset-0 flex justify-center items-center pointer-events-none z-10">
        <img src="/benefits.jpg" alt="Девушка в спортивной одежде" 
             class="max-h-[600px] md:max-h-[700px] w-auto object-cover opacity-100 transform translate-y-8 md:translate-y-0">
      </div>
      
      <div class="md:w-1/3 text-right z-20 relative mt-10 md:mt-0">
        
        <div class="mb-6">
          <img src="/results.png" alt="График роста" class="w-full max-w-[200px] ml-auto object-contain">
        </div>
        
        <p class="text-2xl font-bold mb-4">
          Растут результаты компании
        </p>
        <p class="text-lg text-white/80">
          Сотрудники меньше выгорают и работают более эффективно
        </p>
      </div>
      
    </div>
  </section>
</template>

<script setup>

</script>
