pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/shivanshmishra54/Exp1-SamplewebPage.git'
            }
        }
        stage('Build') {
            steps {
                echo 'Building the application...'
                // Example: sh 'npm install && npm run build'
            }
        }
        stage('Test') {
            steps {
                echo 'Running tests...'
                // Example: sh 'npm test'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                // Example deployment script or SSH command
            }
        }
    }
}
