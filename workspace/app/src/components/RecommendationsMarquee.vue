<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import { Recommendations, type SearchPayload } from "@gocanto/domain";
import type { RecommendationRecord } from "@gocanto/store";
import { TestimonialMarquee, type Testimonial } from "#app/components/ui/testimonial-marquee";
import SearchResultDetail from "#app/components/SearchResultDetail.vue";
import { useAsyncInView } from "#app/lib/useAsyncInView";

const section = ref<HTMLElement | null>(null);

const {
    data: recommendationsFixture,
    error,
    retry,
} = useAsyncInView(section, async () => {
    const store = await import("@gocanto/store/recommendations");

    return store.recommendations;
});

const picked = computed<RecommendationRecord[]>(() => {
    if (!recommendationsFixture.value) {
        return [];
    }

    return [...Recommendations.listNewestFirst(recommendationsFixture.value)];
});

const byId = computed<Map<string, RecommendationRecord>>(
    () => new Map(picked.value.map((r) => [r.uuid, r])),
);

const items = computed<Testimonial[]>(() =>
    recommendationsFixture.value
        ? [...Recommendations.testimonials(recommendationsFixture.value)]
        : [],
);

const loading = computed(() => recommendationsFixture.value === null && !error.value);

const sheetOpen = ref(false);

const activePayload = shallowRef<SearchPayload | null>(null);

function handleSelect(item: Testimonial) {
    const record = byId.value.get(item.id);

    if (!record) {
        return;
    }

    activePayload.value = { kind: "Recommendation", data: record };
    sheetOpen.value = true;
}
</script>

<template>
    <section id="testimonials" ref="section">
        <div class="sect-head">
            <div>
                <span class="kicker">Proof · What people I've worked with say</span>
                <h2>Testimonials.</h2>
            </div>
            <div class="sub">
                These are notes from engineers, managers and founders I've shipped software with.
                The
                <span style="color: var(--amber)">highlighted ones</span> are the ones I'd point a
                recruiter to first.
            </div>
        </div>

        <div v-if="error" class="py-10 text-center text-sm text-muted-foreground">
            Couldn't load testimonials.
            <button type="button" class="underline" @click="retry">Retry</button>
        </div>
        <TestimonialMarquee
            v-else
            :items="items"
            :speed="160"
            :loading="loading"
            @select="handleSelect"
        />
    </section>
    <SearchResultDetail v-model:open="sheetOpen" :payload="activePayload" />
</template>
