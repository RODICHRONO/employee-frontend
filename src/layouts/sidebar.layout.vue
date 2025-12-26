<script setup lang="ts">
//@ts-ignore
import { RouterLink } from 'vue-router';
import { routesAlias } from '../routealias';
import {Icon} from "@iconify/vue"

    const tabNavsDesktop = [
        {
            link: routesAlias.personels.home,
            text: "Ressources humaines",
            icon: "clarity:employee-solid",
        },
        {
            link: routesAlias.parametres.home,
            text: "Parametres",
            icon: "ic:round-settings",
        },
    ];
</script>

<template>
    <div 
        class="
            h-full bg-gray-900 px-1 py-2
            overflow-y-auto
        "
    >
        <div 
            class="
                flex flex-col
                gap-3 h-full
            "
        >
            <h3 
                class="
                    h-17.5 flex items-center px-2 
                    text-[20px] text-white leading-none
                    text-title
                "
            >
                Ressources humaines
            </h3>

            <nav 
                class="relative px-2 flex flex-col gap-3"
            >
                <div 
                    v-for="item in tabNavsDesktop" 
                    :key="item.link" 
                >
                    <RouterLink 
                        :to="item.link" 
                        class="
                            flex-row text-white
                            flex items-center 
                            hover:bg-gray-700 rounded-md
                            gap-1 p-2 text-paragraphe
                        "
                    >
                        <Icon v-if="item.icon" :icon="item.icon" class="w-6 h-6"/> 
                        {{ item.text }}
                    </RouterLink>
                </div>
            </nav>

        </div>
    </div>
</template>

<style>
    
</style>