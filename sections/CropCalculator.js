import { ref, computed } from "vue";
import { yieldFactors } from "../config/factors.js";

export default {
  name: "CropCalculator",
  setup() {
    const inputs = ref({
      seedingNormKg: 100, // Norma wysiewu na ha (kg/ha)
      seedMass: 0.05, // Masa 1 nasiona (g)
      earsPerPlant: 3, // Ile kłosów z jednego nasiona
      seedsPerEar: 30, // Ile nasion w kłosie
      germinationRate: 95, // Zdolność kiełkowania (%)
    });

    // Czynniki wpływające na plon
    const factors = ref(
      yieldFactors.map((f) => ({
        ...f,
        enabled: f.enabled,
        impact: f.impact,
      }))
    );

    // Przeliczenie kg na ilość nasion
    const seedingNormSeeds = computed(() => {
      return (inputs.value.seedingNormKg * 1000) / inputs.value.seedMass;
    });

    // Obliczenia
    const germinatedSeeds = computed(() => {
      return seedingNormSeeds.value * (inputs.value.germinationRate / 100);
    });

    const totalEars = computed(() => {
      return germinatedSeeds.value * inputs.value.earsPerPlant;
    });

    const totalSeeds = computed(() => {
      return totalEars.value * inputs.value.seedsPerEar;
    });

    const harvestMassGrams = computed(() => {
      return totalSeeds.value * inputs.value.seedMass;
    });

    const harvestMassKg = computed(() => {
      return harvestMassGrams.value / 1000;
    });

    const harvestMassTons = computed(() => {
      return harvestMassKg.value / 1000;
    });

    const yieldPerHa = computed(() => {
      return harvestMassTons.value;
    });

    // Obliczenie wpływu czynników na plon
    const yieldReduction = computed(() => {
      return factors.value.reduce((totalReduction, factor) => {
        if (factor.enabled) {
          // Jeśli czynnik włączony, wpływa procentowo na podstawie suwaka
          // impact 0% = brak wpływu, 100% = maksymalny wpływ
          return (
            totalReduction + (factor.maxReduction * (100 - factor.impact)) / 100
          );
        }
        // Jeśli wyłączony, nie wpływa
        return totalReduction;
      }, 0);
    });

    // Finalny plon z uwzględnieniem czynników
    const finalHarvestKg = computed(() => {
      const reduction = yieldReduction.value / 100;
      return harvestMassKg.value * (1 - reduction);
    });

    const factorImpactDetails = computed(() => {
      return factors.value
        .filter((f) => f.enabled)
        .map((f) => ({
          name: f.name,
          reduction: ((f.maxReduction * (100 - f.impact)) / 100).toFixed(1),
        }));
    });

    return {
      inputs,
      factors,
      seedingNormSeeds,
      germinatedSeeds,
      totalEars,
      totalSeeds,
      harvestMassGrams,
      harvestMassKg,
      harvestMassTons,
      yieldPerHa,
      yieldReduction,
      finalHarvestKg,
      factorImpactDetails,
    };
  },
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <!-- Panel wejściowy -->
      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-xl font-bold text-green-700 mb-4">Parametry Rośliny</h2>
        
        <div class="space-y-3">
          <!-- Norma wysiewu w kg -->
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">
              📌 Norma wysiewu (kg/ha)
            </label>
            <input 
              v-model.number="inputs.seedingNormKg"
              type="number" 
              class="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="0"
              step="10"
            />
            <p class="text-xs text-gray-500 mt-1">80-150</p>
            <p class="text-xs text-green-600 font-semibold">
              = {{ seedingNormSeeds.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }} szt/ha
            </p>
          </div>

          <!-- Masa 1 nasiona -->
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">
              ⚖️ Masa nasiona (g)
            </label>
            <input 
              v-model.number="inputs.seedMass"
              type="number" 
              class="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="0"
              step="0.01"
            />
            <p class="text-xs text-gray-500 mt-1">0.04-0.08g</p>
          </div>

          <!-- Liczba kłosów z nasiona -->
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">
              🌱 Kłosy/roślina
            </label>
            <input 
              v-model.number="inputs.earsPerPlant"
              type="number" 
              class="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="1"
              step="0.5"
            />
            <p class="text-xs text-gray-500 mt-1">2-5</p>
          </div>

          <!-- Nasiona w kłosie -->
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">
              🌾 Nasiona/kłos
            </label>
            <input 
              v-model.number="inputs.seedsPerEar"
              type="number" 
              class="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="1"
              step="1"
            />
            <p class="text-xs text-gray-500 mt-1">20-50</p>
          </div>

          <!-- Zdolność kiełkowania -->
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">
              ✅ Kiełkowanie (%)
            </label>
            <input 
              v-model.number="inputs.germinationRate"
              type="number" 
              class="w-full px-3 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="0"
              max="100"
              step="0.1"
            />
            <p class="text-xs text-gray-500 mt-1">85-98%</p>
          </div>
        </div>
      </div>

      <!-- Panel czynników wpływających na plon -->
      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-xl font-bold text-orange-700 mb-3">Czynniki na Plon</h2>
        
        <div class="space-y-2">
          <div v-for="factor in factors" :key="factor.id" class="border border-gray-200 rounded p-2 hover:bg-gray-50">
            <div class="flex items-start gap-2">
              <!-- Checkbox -->
              <div class="flex items-center pt-1">
                <input 
                  v-model="factor.enabled"
                  type="checkbox" 
                  :id="'factor-' + factor.id"
                  class="w-4 h-4 accent-green-600 cursor-pointer"
                />
              </div>
              
              <!-- Informacje o czynniku -->
              <div class="flex-1 min-w-0">
                <label :for="'factor-' + factor.id" class="flex items-center gap-2 cursor-pointer mb-1">
                  <span class="text-lg">{{ factor.icon }}</span>
                  <div class="min-w-0">
                    <h3 class="font-semibold text-gray-900 text-sm">{{ factor.name }}</h3>
                    <p class="text-xs text-gray-600">{{ factor.description }}</p>
                  </div>
                </label>
                
                <!-- Suwak wpływu (tylko gdy włączony) -->
                <div v-if="factor.enabled" class="ml-6">
                  <label class="block text-xs font-medium text-gray-700 mb-1">
                    {{ factor.impact }}% (↓{{ (factor.maxReduction * (100 - factor.impact) / 100).toFixed(0) }}%)
                  </label>
                  <input 
                    v-model.number="factor.impact"
                    type="range" 
                    min="0" 
                    max="100" 
                    step="5"
                    class="w-full h-1 bg-gray-200 rounded appearance-none cursor-pointer accent-green-600"
                  />
                </div>
                
                <!-- Ikona wyłączenia -->
                <div v-else class="ml-6 text-xs text-green-700 font-medium">
                  ✅ Wyłączony
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Podsumowanie wpływu -->
        <div v-if="yieldReduction > 0" class="mt-3 p-2 bg-red-50 border border-red-200 rounded text-xs">
          <div class="font-semibold text-red-900 mb-1">Redukcja plonu:</div>
          <div class="text-red-800">
            <div v-for="impact in factorImpactDetails" :key="impact.name" class="flex justify-between">
              <span>{{ impact.name }}</span>
              <span class="font-semibold">-{{ impact.reduction }}%</span>
            </div>
            <div class="border-t border-red-200 mt-1 pt-1 font-bold flex justify-between">
              <span>RAZEM:</span>
              <span>-{{ yieldReduction.toFixed(1) }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Wyniki z czynnikami -->
      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-xl font-bold text-blue-700 mb-3">Wyniki</h2>
        
        <div class="space-y-2">
          <!-- Masa urodzaju w kilogramach -->
          <div class="bg-green-50 border-l-4 border-green-500 rounded shadow p-4">
            <h3 class="text-xs font-semibold text-green-900 mb-1">🎯 URODZAJ TEORETYCZNY</h3>
            <p class="text-3xl font-bold text-green-700">
              {{ harvestMassKg.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }}
            </p>
            <p class="text-xs text-green-700">kg/ha (bez czynników)</p>
          </div>

          <!-- Finalny plon z czynnikami -->
          <div v-if="yieldReduction > 0" class="bg-orange-50 border-l-4 border-orange-500 rounded shadow p-4">
          <h3 class="text-xs font-semibold text-orange-900 mb-1">📊 URODZAJ PROGNOZOWANY</h3>
          <p class="text-3xl font-bold text-orange-700">
            {{ finalHarvestKg.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }}
          </p>
          <p class="text-xs text-orange-700">kg/ha (z czynnikami)</p>
          <p class="text-xs text-orange-600 mt-1">-{{ yieldReduction.toFixed(1) }}%</p>
        </div>

        <div v-else class="bg-green-100 border-l-4 border-green-600 rounded shadow p-4">
          <h3 class="text-sm font-semibold text-green-900 mb-2">✅ WSZYSTKIE CZYNNIKI OPTYMALNE</h3>
          <p class="text-4xl font-bold text-green-600">
            {{ finalHarvestKg.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }}
          </p>
          <p class="text-xs text-green-700 mt-2">kg/ha - pełny potencjał plonu</p>
          </div>

        <!-- Tabelka podsumowania -->
        <div class="bg-white rounded shadow p-3">
          <h3 class="text-xs font-semibold text-gray-900 mb-2">📊 Podsumowanie</h3>
          <table class="w-full text-xs">
            <tbody class="divide-y">
              <tr class="hover:bg-gray-50">
                <td class="py-1 text-gray-700">Wysiane</td>
                <td class="py-1 text-right font-semibold">{{ inputs.seedingNormKg }} kg ({{ seedingNormSeeds.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }} szt)</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="py-1 text-gray-700">Kiełkowanie</td>
                <td class="py-1 text-right font-semibold">{{ inputs.germinationRate }}%</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="py-1 text-gray-700">Żywe rośliny</td>
                <td class="py-1 text-right font-semibold">{{ germinatedSeeds.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }}</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="py-1 text-gray-700">Kłosy/rośl.</td>
                <td class="py-1 text-right font-semibold">{{ inputs.earsPerPlant }}</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="py-1 text-gray-700">Nasiona/kł.</td>
                <td class="py-1 text-right font-semibold">{{ inputs.seedsPerEar }}</td>
              </tr>
              <tr class="hover:bg-gray-50">
                <td class="py-1 text-gray-700">Masa nas.</td>
                <td class="py-1 text-right font-semibold">{{ inputs.seedMass }}g</td>
              </tr>
              <tr class="bg-green-100 hover:bg-green-200">
                <td class="py-1 font-bold text-green-900">TEORETYCZ.</td>
                <td class="py-1 text-right font-bold text-green-900">
                  {{ harvestMassKg.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }} kg
                </td>
              </tr>
              <tr class="bg-orange-100 hover:bg-orange-200">
                <td class="py-1 font-bold text-orange-900">PROGNOZA</td>
                <td class="py-1 text-right font-bold text-orange-900">
                  {{ finalHarvestKg.toLocaleString('pl-PL', { maximumFractionDigits: 0 }) }} kg
                </td>
              </tr>
              <tr v-if="yieldReduction > 0" class="bg-red-50">
                <td class="py-1 text-xs text-red-700">Redukcja</td>
                <td class="py-1 text-right font-semibold text-red-700">
                  -{{ yieldReduction.toFixed(1) }}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
};
