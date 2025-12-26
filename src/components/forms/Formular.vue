<template>
    <div class="relative p-3">
        <form @submit.prevent="soumettre()" class="mt-4 p-3">
            <div :class="grid" class="">
                <div v-for="(c, index0) in fields" :key="c" class="space-y-1.5">
                    <div class="flex items-center justify-between">
                        <label class="text-md text-terciary" :for="`f_${c.label}`">{{ c.label }}</label>
                        <a h-ref="#" v-if="c.ajout" @click="ajouterData(index0)"
                            class="cursor-pointer text-md text-primary hover:underline-offset-4 hover:underline"
                            variant="link">Ajouter</a>
                        <a h-ref="#" v-if="c.ajout1" @click="ajouter1Data(index0)"
                            class="cursor-pointer text-md text-primary hover:underline-offset-4 hover:underline"
                            variant="link">Ajouter</a>
                    </div>
                    <div class="w-full">
                        <!-- <MultiSelectInput v-if="c.type == 'multiselect'" v-model="props.form[c.name]" :options="c.list" /> -->
                        <Input min="0" required="required" :max="c.max ? c.max : 10000000"
                            @change="c.change ? refreshForm() : ''" v-model="props.form[c.name]"
                            :placeholder="c.exemple" v-if="inputTypes.includes(c.type)" variant="none" :type="c.type"
                            :name="`f_${c.label}`" :id="`f_${c.label}`" size="lg"
                            class=" border selection:bg-blue-400 text-terciary border-slate-300  bg-gray-50 rounded-md" :disabled="c.disabled" />
                        <!-- <UInputMenu :multiple="c.multiple"
                            @change="c.change1 ? refreshForm3(props.form[c.name].value, index0) : c.change ? refresh(props.form[c.name].value) : ''"
                            v-model="props.form[c.name]" required="required" :placeholder="c.exemple"
                            v-if="c.type == 'inputmenu'" class=" border selection:bg-blue-400 text-terciary border-slate-300  bg-gray-50 rounded-md"
                            variant="none" :type="c.type" :name="`f_${c.label}`" :id="`f_${c.label}`"
                            option-attribute="name" :options="c.list" size="lg" :disabled="c.disabled" /> -->
                        <Select v-model="props.form[c.name]" required="required" :placeholder="c.exemple"
                            v-if="c.type == 'select'" variant="none"
                            class=" border border-slate-300 text-terciary selection:bg-blue-400  bg-gray-50 rounded-md" color="gray" :type="c.type"
                            :name="`f_${c.label}`" :id="`f_${c.label}`" option-attribute="name" :options="c.list"
                            size="lg" :disabled="c.disabled" />
                        <TextArea v-model="props.form[c.name]" required="required" :placeholder="c.exemple"
                            v-if="c.type == 'textarea'" variant="none"
                            class=" border border-slate-300 text-terciary selection:bg-blue-400 bg-gray-50 rounded-md" color="gray" :type="c.type"
                            :name="`f_${c.label}`" :id="`f_${c.label}`" size="lg" :disabled="c.disabled"
                            :maxlength="c.maxLength" />
                        <!-- Compteur de caractères pour textarea -->
                        <div v-if="c.type == 'textarea' && c.showCounter" class="flex justify-end mt-1">
                            <span class="text-xs text-gray-500" :class="{ 'text-red-500': (props.form[c.name]?.length || 0) >= (c.maxLength || 255) }">
                                {{ (props.form[c.name]?.length || 0) }}/{{ c.maxLength || 255 }}
                            </span>
                        </div>
                        <!-- <USelectMenu multiple v-model="props.form[c.name]" required="required" :placeholder="c.exemple"
                            v-if="c.type == 'selectmenu'" variant="none"
                            class=" border border-slate-300 text-terciary selection:bg-blue-400  bg-gray-50 rounded-md" color="gray" :type="c.type"
                            :name="`f_${c.label}`" :id="`f_${c.label}`" option-attribute="name" :options="c.list"
                            size="lg" :disabled="c.disabled" /> -->
                    </div>
                </div>
            </div>
            <div v-for="(l, index) in fieldsl" :key="l" class="mt-4">
                <div class="flex items-center justify-between">
                    <label class="text-md text-terciary" :for="`f_${l.label}`">{{ l.label }}</label>
                    <Button @click="ajouterLigne(index)" class="text-base font-medium text-primary-dark" variant="link">Ajouter</Button>
                </div>
                <div v-if="l?.ligne?.length == 0"
                    class="p-3 text-sm  border border-slate-300  text-center rounded-md bg-gray-50 text-slate-500">
                    Aucune ligne de {{ l.label.toLowerCase() }}
                </div>
                <div v-if="l?.ligne?.length > 0" class="overflow-y-auto max-h-72  bg-[#e4eef5] rounded-md p-4 ">
                <div v-for="(m, index1) in l.ligne" :key="(m, index1)" :id="`id_${index1}`" :class="grid2"
                    class="mb-4 mt-2 pt-3 border-slate-300 border-b pb-3">
                    <div v-for="(c, index2) in m.list" :key="(c, index2)" :id="`id_${c.label}_${index2}`"
                        class="space-y-1.5">
                        <div class="flex items-center justify-between">
                            <label class="text-md text-terciary" :for="`f_${c.label}`">{{ c.label }}</label>
                            <a h-ref="#" v-if="c.ajout" @click="ajouterData(index0)"
                                class="cursor-pointer text-md text-primary hover:underline-offset-4 hover:underline"
                                variant="link">Ajouter</a>
                            <a h-ref="#" v-if="c.ajout1" @click="ajouter1Data(index0)"
                                class="cursor-pointer text-md text-primary hover:underline-offset-4 hover:underline"
                                variant="link">Ajouter</a>
                        </div>

                        <div class="flex items-center space-x-2">
                            <div class="w-full">
                                <Input min="0" required="required" :max="c.max ? c.max : 10000000"
                                    @change="c.change ? refreshForm() : ''" v-model="c.vmodel" :placeholder="c.exemple"
                                    v-if="inputTypes.includes(c.type)" variant="none"
                                    class=" border border-slate-300 selection:bg-blue-400 text-terciary bg-gray-50 rounded-md" color="gray" :type="c.type"
                                    :id="`f_${c.label}_${index1}_${index2}`" size="lg" :disabled="c.disabled" />
                                <!-- <UInputMenu :multiple="c.multiple"
                                    @change="c.change ? refreshForm2(c.vmodel.value, index1) : ''" v-model="c.vmodel"
                                    required="required" :placeholder="c.exemple" v-if="c.type == 'inputmenu'"
                                    variant="none" class=" border border-slate-300 selection:bg-blue-400 text-terciary bg-gray-50 rounded-md" color="gray"
                                    :type="c.type" :id="`f_${c.label}_${index1}_${index2}`" option-attribute="name"
                                    :options="c.list" size="lg" :disabled="c.disabled" /> -->
                                <Select v-model="c.vmodel" required="required" :placeholder="c.exemple"
                                    v-if="c.type == 'select'" variant="none"
                                    class=" border border-slate-300 selection:bg-blue-400 text-terciary bg-gray-50 rounded-md" color="gray" :type="c.type"
                                    :id="`f_${c.label}_${index1}_${index2}`" option-attribute="name" :options="c.list"
                                    size="lg" :disabled="c.disabled" />
                                <TextArea v-model="c.vmodel" required="required" :placeholder="c.exemple"
                                    v-if="c.type == 'textarea'" variant="none"
                                    class=" border border-slate-300 selection:bg-blue-400 text-terciary bg-gray-50 rounded-md" color="gray" :type="c.type"
                                    :id="`f_${c.label}_${index1}_${index2}`" size="lg" :disabled="c.disabled"
                                    :maxlength="c.maxLength" />
                                <!-- Compteur de caractères pour textarea dans les lignes -->
                                <div v-if="c.type == 'textarea' && c.showCounter" class="flex justify-end mt-1">
                                    <span class="text-xs text-gray-500" :class="{ 'text-red-500': (c.vmodel?.length || 0) >= (c.maxLength || 255) }">
                                        {{ (c.vmodel?.length || 0) }}/{{ c.maxLength || 255 }}
                                    </span>
                                </div>
                                <!-- <USelectMenu v-model="c.vmodel" required="required" :placeholder="c.exemple"
                                    v-if="c.type == 'selectmenu'" variant="none"
                                    class=" border border-slate-300 selection:bg-blue-400 text-terciary bg-gray-50 rounded-md" color="gray" :type="c.type"
                                    :id="`f_${c.label}_${index1}_${index2}`" option-attribute="name" :options="c.list"
                                    size="lg" :disabled="c.disabled" /> -->
                            </div>
                            <Button v-if="c == m.list.at(-1)" @click="retirerLigne(index, m.id)" color="rose"
                                icon="line-md:close" rounded-full size="md" class="text-sm" variant="outline" />
                          </div>
                        </div>
                    </div>
                </div>
            </div>

            <hr class="mb-3 mt-7">
            <div class="flex items-center justify-between">
                <div></div>
                <div class="flex items-center space-x-3 w-fit">
                    <Button @click="props.retour()" label="Retour" color="gray" outline
                        icon="ic:twotone-arrow-circle-left" size="lg" class="bg-gray-100 rounded-md" />
                    <Button type="submit" label="Enregistrer" icon="ant-design:save-twotone" size="lg" variant="none" :loading="isLoading"
                        class="relative text-white bg-primary rounded-md" />
                </div>
            </div>
        </form>

    </div>
</template>
<script setup>
    import { computed, ref } from 'vue';
import Button from '../ui/Button.vue';
    import Input from '../ui/Input.vue';
    import Select from '../ui/Select.vue';
    import TextArea from '../ui/TextArea.vue';
   
    const inputTypes = [
        "text",
        "password",
        "email",
        "number",
        "tel",
        "url",
        "date",
        "time",
        "checkbox",
        "radio",
        "range",
        "color",
        "file",
        "hidden"
    ];
    const message = ref('')
    const isMessage = ref(false)
    const isLoading = ref(false)

    const props = defineProps({
        titre: {
            type: String,
            required: false
        },
        form: {
            type: Object,
            required: true
        },
        champs: {
            type: Array,
            required: true
        },
        champsl: {
            type: Array,
            required: true
        },
        envoyer: {
            type: Function,
            required: false
        },
        retour: {
            type: Function,
            required: false
        },
        actualiser: {
            type: Function,
            required: false
        },
        refresh: {
            type: Function,
            required: false
        },
        refresh2: {
            type: Function,
            required: false
        },
        refresh3: {
            type: Function,
            required: false
        },
        ajouterData: {
            type: Function,
            required: false
        },
        ajouter1Data: {
            type: Function,
            required: false
        },
        continuer: {
            type: String,
            required: false
        }
    })

    const datas = ref(props.donnee)
    const fields = ref(props.champs)
    const fieldsl = ref(props.champsl)
    //const listeChampLigne = ref([])

    const grid = computed(() => {
        if (fields.value.length < 2) {
            return 'grid grid-cols-1 text-terciary max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 w-full'
        }
        if (fields.value.length == 2) {
            return 'grid grid-cols-2 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 w-full'
        }
        if (fields.value.length == 3) {
            return 'grid grid-cols-2 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 w-full'
        }
        if (fields.value.length == 4) {
            return 'grid grid-cols-2 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 w-full'
        }
        if (fields.value.length > 2) {
            return 'grid grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 w-full'
        }
    })

    const grid2 = computed(() => {
        if (fieldsl.value[0].clone.length < 2) {
            return 'grid grid-cols-1 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 mb-4 w-full'
        }
        if (fieldsl.value[0].clone.length == 2) {
            return 'grid grid-cols-2 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 mb-4 w-full'
        }
        if (fieldsl.value[0].clone.length == 4) {
            return 'grid grid-cols-2 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 mb-4 w-full'
        }
        if (fieldsl.value[0].clone.length > 2) {
            return 'grid grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-5 mb-4 w-full'
        }
    })

    async function soumettre() {
        isLoading.value = true
        try {
            await props.envoyer(props.form, fieldsl.value)
            // message.value = useUserStore().reqst
            message.value = props.form.reqst || ''
            isMessage.value = true
        } finally {
            isLoading.value = false
        }
    }
    function ajouterLigne(index) {

        const clone = fieldsl.value[index].clone
        const taille = fieldsl.value[index].ligne.length

        const nclone = clone.map(field => ({ ...field, vmodel: '' }));

        const obj = {
            id: taille,
            list: nclone
        }

        fieldsl.value[index].ligne.push(obj)
    }
    function retirerLigne(i1, i2) {
        fieldsl.value[i1].ligne = fieldsl.value[i1].ligne.filter(c => c.id != i2)
        console.log(i2);
    }
    function refresh(id) {
        props.actualiser(id)
    }
    function refreshForm() {
        props.refresh(fieldsl.value[0].ligne, props.form)
    }
    function refreshForm2(id, pos) {
        props.refresh2(id, fieldsl.value[0].ligne, pos)
    }
    function refreshForm3(id, pos) {
        props.refresh3(id, fieldsl.value[0].ligne, pos)
    }
    function ajouterData(id) {
        props.ajouterData(id)
    }
    function ajouter1Data(id) {
        props.ajouter1Data(id)
    }
</script>
