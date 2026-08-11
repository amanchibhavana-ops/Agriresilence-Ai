import { PestRisk, WeatherData, CropType } from '../types';

export const pestRiskService = {
  calculatePestRisk(crop: CropType, weather: WeatherData): PestRisk {
    const { humidity, temperature, rainProbability } = weather;

    let level: 'Low' | 'Medium' | 'High' = 'Medium';
    let levelTe = 'మధ్యస్థమైన ముప్పు';
    let pests: string[] = ['Aphids (పేను బంక)', 'Whitefly (తెల్ల ఈగ)'];
    let why = `High relative humidity (${humidity}%) and warm temperatures (${temperature}°C) favor rapid multiplication of sap-sucking pests.`;
    let whyTe = `అధిక తేమ (${humidity}%) మరియు వెచ్చని ఉష్ణోగ్రత (${temperature}°C) రసం పీల్చే పురుగుల ఉధృతికి కారణం.`;
    let whatToMonitor = 'Inspect leaf undersides and fresh shoot tips every morning for sticky honeydew residues.';
    let whatToMonitorTe = 'ప్రతిరోజూ ఉదయం ఆకుల వెనుక భాగాలను మరియు లేత చిగుళ్లను తనిఖీ చేయండి.';

    if (humidity > 80 || rainProbability > 70) {
      level = 'High';
      levelTe = 'అధిక ముప్పు';
      pests = ['Fungal Blight Spores (శిలీంధ్ర బీజాలు)', 'Stem Borer (కాండం తొలిచే పురుగు)', 'Aphids (పేను బంక)'];
      why = `Extreme humidity (${humidity}%) combined with rain forecast (${rainProbability}%) creates critical risk for fungal spore germination and pest infestation.`;
      whyTe = `అత్యధిక తేమ (${humidity}%) మరియు వర్ష సూచన (${rainProbability}%) శిలీంధ్ర తెగుళ్ళు వ్యాపించడానికి తీవ్రమైన కారణం.`;
      whatToMonitor = 'Check for dark leaf spots, stem lesions, and waterlogged soil conditions.';
      whatToMonitorTe = 'ఆకులపై నల్లటి మచ్చలు, కాండం దెబ్బతినడం మరియు నీరు నిలవడం గమనించండి.';
    } else if (humidity < 60 && temperature < 30) {
      level = 'Low';
      levelTe = 'తక్కువ ముప్పు';
      pests = ['Spider Mites (ఎర్ర నల్లి)'];
      why = 'Moderate weather parameters currently restrain active pest population growth.';
      whyTe = 'సాధారణ వాతావరణం వల్ల పురుగుల ఉధృతి ప్రస్తుతం తక్కువగా ఉంది.';
      whatToMonitor = 'Perform routine weekly field scouting.';
      whatToMonitorTe = 'వారానికి ఒకసారి పొలాన్ని తనిఖీ చేయండి.';
    }

    return {
      level,
      levelTe,
      pests,
      why,
      whyTe,
      whatToMonitor,
      whatToMonitorTe,
    };
  },
};
