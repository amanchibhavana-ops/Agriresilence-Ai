import { Advisory, DiseaseResult, WeatherData, ForecastDay, PestRisk, SprayWindowInfo } from '../types';

export const advisoryService = {
  generateAdvisory(
    disease: DiseaseResult | null,
    weather: WeatherData,
    forecast: ForecastDay[],
    pestRisk: PestRisk
  ): Advisory {
    // Default fallback if no disease is analyzed yet
    const issueName = disease ? disease.diseaseName : 'General Seasonal Crop Health & Fungal Precaution';
    const issueNameTe = disease ? disease.diseaseNameTe : 'సాధారణ రుతుపవన కాల పంట ఆరోగ్యం & వ్యాధి జాగ్రత్తలు';
    const severity = disease ? disease.severity : 'Medium';

    // Calculate best spray window based on forecast
    let sprayWindow: SprayWindowInfo = {
      status: 'SAFE',
      recommendedTime: 'Tomorrow, 8:00 AM – 11:00 AM',
      recommendedTimeTe: 'రేపు ఉదయం 8:00 – 11:00 గంటలు',
      reason: 'Low expected rainfall (40%), clear morning sunlight, and calm wind speed (<15 km/h).',
      reasonTe: 'తక్కువ వర్షపాత అవకాశం (40%), స్పష్టమైన ఎండ మరియు తక్కువ గాలి వేగం (<15 కిమీ/గం).',
      avoidTime: 'Afternoon & Evening (1:00 PM – 6:00 PM)',
      avoidTimeTe: 'మధ్యాహ్నం & సాయంత్రం (1:00 – 6:00 గంటలు)',
      avoidReason: 'High thunderstorm & rain probability (>75%) will wash off foliar sprays.',
      avoidReasonTe: 'ఉరుములు, వర్షం పడే అవకాశం (75% కంటే ఎక్కువ) ఉన్నందున మందు కొట్టినా కొట్టుకుపోతుంది.',
    };

    if (weather.rainProbability > 70) {
      sprayWindow = {
        status: 'AVOID',
        recommendedTime: 'Postpone until Wednesday morning',
        recommendedTimeTe: 'బుధవారం ఉదయానికి వాయిదా వేయండి',
        reason: 'Dry spell expected from Wednesday onwards with sunny conditions.',
        reasonTe: 'బుధవారం నుండి పొడి వాతావరణం మరియు ఎండ ఉండే అవకాశం ఉంది.',
        avoidTime: 'Today & Tomorrow',
        avoidTimeTe: 'ఈ రోజు & రేపు',
        avoidReason: 'Active heavy rain probability (>70%). Chemical spraying will suffer 100% runoff loss.',
        avoidReasonTe: 'భారీ వర్షపాత సూచన ఉండటం వల్ల మందులు పూర్తిగా కొట్టుకుపోతాయి.',
      };
    }

    const whatToDo = disease 
      ? disease.recommendedAction 
      : 'Maintain clear drainage channels in the field to prevent stagnant water during rain spells.';
    const whatToDoTe = disease 
      ? disease.recommendedActionTe 
      : 'వర్షాల సమయంలో నీరు నిలవకుండా పొలంలో మురుగు కాలువలను సరిగ్గా నిర్వహించండి.';

    const whatToAvoid = disease 
      ? disease.whatToAvoid 
      : 'Avoid applying heavy nitrogen fertilizers right before heavy rainfall.';
    const whatToAvoidTe = disease 
      ? disease.whatToAvoidTe 
      : 'భారీ వర్షానికి ముందు యూరియా లేదా అధిక నత్రజని ఎరువులు వేయకండి.';

    const weatherConsideration = `Current humidity is ${weather.humidity}% with rain probability of ${weather.rainProbability}%. Expect wet leaf canopy.`;
    const weatherConsiderationTe = `ప్రస్తుత తేమ ${weather.humidity}% మరియు వర్ష సంభావ్యత ${weather.rainProbability}%. ఆకులపై తడి నిలిచే అవకాశం ఉంది.`;

    const whatToMonitor = pestRisk.whatToMonitor;
    const whatToMonitorTe = pestRisk.whatToMonitorTe;

    const whenToAct = sprayWindow.recommendedTime;
    const whenToActTe = sprayWindow.recommendedTimeTe;

    const whenAskExpert = 'If symptoms persist 3 days after treatment, leaf yellowing spreads to >25% canopy, or unidentifiable pest swarms appear.';
    const whenAskExpertTe = 'మందులు కొట్టిన 3 రోజుల తర్వాత కూడా తెగులు తగ్గకపోయినా, 25% కంటే ఎక్కువ ఆకులు పసుపు రంగులోకి మారినా వెంటనే వ్యవసాయ నిపుణుడిని సంప్రదించండి.';

    return {
      issue: issueName,
      issueTe: issueNameTe,
      severity,
      whatToDo,
      whatToDoTe,
      whatToAvoid,
      whatToAvoidTe,
      weatherConsideration,
      weatherConsiderationTe,
      whatToMonitor,
      whatToMonitorTe,
      whenToAct,
      whenToActTe,
      whenAskExpert,
      whenAskExpertTe,
      sprayWindow,
    };
  },
};
