## Step 12: Create Jenkinsfile

Create file: `Jenkinsfile` in root directory:

```groovy
pipeline {
    agent any
    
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
                sh 'npm run test:all'
            }
        }
        
        stage('Generate Reports') {
            steps {
                sh 'npm run report:generate'
            }
        }
    }
    
    post {
        always {
            archiveArtifacts artifacts: 'cypress/reports/**/*', fingerprint: true
            publishHTML([
                reportDir: 'cypress/reports',
                reportFiles: 'cucumber-report.html',
                reportName: 'BDD Test Report'
            ])
        }
    }
}