// Report generator utility for creating downloadable PDF reports
export const generateAnalysisReport = (analysis) => {
  const reportData = {
    title: 'VitalsVantage AI Analysis Report',
    analysisId: analysis.analysisId,
    patientInfo: {
      name: `${analysis.patientId.firstName} ${analysis.patientId.lastName}`,
      patientId: analysis.patientId.patientId,
      dateOfBirth: new Date(analysis.patientId.dateOfBirth).toLocaleDateString(),
      gender: analysis.patientId.gender,
      analysisDate: new Date(analysis.completedAt).toLocaleDateString()
    },
    overallAssessment: analysis.results.overallAssessment,
    imageAnalysis: analysis.results.imageAnalysis,
    labAnalysis: analysis.results.labAnalysis,
    clinicalAnalysis: analysis.results.clinicalAnalysis,
    aiAgent: analysis.aiAgent,
    processingTime: analysis.processingTime
  }

  return reportData
}

export const downloadHTMLReport = (analysis) => {
  const reportData = generateAnalysisReport(analysis)
  
  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>VitalsVantage AI Analysis Report</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: #fff;
        }
        .header {
            text-align: center;
            border-bottom: 3px solid #0ea5e9;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {