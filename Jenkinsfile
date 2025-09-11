pipeline {
    agent any

    environment {
        BASE_URL = "https://api.exchangeratesapi.io/v1"
        NODE_ENV = "test"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Publish Jest HTML Report') {
            steps {
                
                archiveArtifacts artifacts: 'reports/test-report.html', fingerprint: true
                
                // Publish HTML report inside Jenkins UI
                publishHTML(target: [
                    reportDir: 'reports',
                    reportFiles: 'test-report.html',
                    reportName: 'Jest HTML Report',
                    keepAll: true,
                    alwaysLinkToLastBuild: true
                ])
            }
        }
    }

    post {
        always {
            cleanWs()
        }
    }
}
