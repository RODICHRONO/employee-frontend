<script setup>
import HeaderLayout from './header.layout.vue';
import SidebarLayout from './sidebar.layout.vue';

    
</script>

<template>
    <div 
        class="
            flex flex-row h-screen w-full relative
        "
    >
        <div>
            
            <div 
                class="
                    min-[1040px]:block hidden w-60
                    h-screen
                "
            >
                <!-- Rendu ordinateur -->
                <SidebarLayout/>
            </div>

            <!-- Rendu mobile -->
            <div 
                class="
                    min-[1040px]:hidden block h-full 
                    transition-all duration-300
                    absolute z-3 w-60
                "
            >
                <SidebarLayout/>
            </div>
        </div>
        <div class="flex-1 bg-gray-200">
            <div class="shadow-md">
                <HeaderLayout/>
            </div>
            <main 
                class="
                    max-h-[calc(100vh-80px)] h-full 
                    overflow-y-auto pb-10
                    px-2 pt-5
                "
            >
                <router-view></router-view>
            </main>
        </div>
    </div>
</template>

<style>
    
</style>