<script setup lang="ts">
import { ref } from "vue";
import { bio } from "@gocanto/store";
import { HtmlSanitizer } from "@gocanto/domain/purify";
import { useInViewReady } from "#app/lib/useAsyncInView";

const section = ref<HTMLElement | null>(null);
const ready = useInViewReady(section);

const data = bio.data;
const stackedFactKeys = new Set(["Originally from"]);

const shouldStackFact = (fact: (typeof data.quick_facts)[number]) => stackedFactKeys.has(fact.key);
const factValueLines = (fact: (typeof data.quick_facts)[number]) => fact.value.split(" · ");

// Bio copy carries inline emphasis. DOMPurify decides what markup survives so
// the template can render it directly.
const paragraphs = data.paragraphs.map((paragraph) => HtmlSanitizer.sanitizeInline(paragraph));
</script>

<template>
    <section id="bio" ref="section">
        <div class="bio">
            <aside class="bio-side">
                <span class="kicker">Who I am</span>
                <h2>
                    <span :class="{ 'sk-shimmer': !ready }">{{ data.tagline }}</span>
                </h2>
                <p class="lede">
                    <span :class="{ 'sk-shimmer': !ready }">
                        This is the short version, in plain English and without buzzwords.
                    </span>
                </p>
                <div class="note">
                    <span :class="{ 'sk-shimmer': !ready }">{{ data.note }}</span>
                </div>
            </aside>

            <div class="bio-body">
                <p v-for="(paragraph, i) in paragraphs" :key="i">
                    <span :class="{ 'sk-shimmer': !ready }" v-html="paragraph" />
                </p>

                <div class="quick-facts">
                    <div v-for="f in data.quick_facts" :key="f.key" class="fact">
                        <div class="k">
                            <span :class="{ 'sk-shimmer': !ready }">{{ f.key }}</span>
                        </div>
                        <div class="v" :class="{ 'v--stacked': shouldStackFact(f) }">
                            <template v-if="shouldStackFact(f)">
                                <span
                                    v-for="line in factValueLines(f)"
                                    :key="line"
                                    :class="{ 'sk-shimmer': !ready }"
                                >
                                    {{ line }}
                                </span>
                            </template>
                            <span v-else :class="{ 'sk-shimmer': !ready }">{{ f.value }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
