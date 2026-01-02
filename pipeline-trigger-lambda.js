const { CodePipelineClient, StartPipelineExecutionCommand } = require('@aws-sdk/client-codepipeline');

const codepipeline = new CodePipelineClient();

exports.handler = async (event) => {
    console.log('Received event:', JSON.stringify(event, null, 2));
    
    const { repositoryName, branchName, commitId } = event;
    
    // Determine pipeline name based on repository and branch
    const pipelineName = getPipelineName(repositoryName, branchName);
    
    if (!pipelineName) {
        console.log(`No pipeline configured for repository: ${repositoryName}, branch: ${branchName}`);
        return { statusCode: 200, message: 'No action required' };
    }
    
    try {
        const params = {
            name: pipelineName,
            sourceRevisions: [{
                actionName: 'Source',
                revisionId: commitId
            }]
        };
        
        const result = await codepipeline.send(new StartPipelineExecutionCommand(params));
        
        console.log(`Pipeline ${pipelineName} started successfully:`, result.pipelineExecutionId);
        
        return {
            statusCode: 200,
            message: `Pipeline ${pipelineName} triggered successfully`,
            executionId: result.pipelineExecutionId
        };
        
    } catch (error) {
        console.error('Error starting pipeline:', error);
        throw error;
    }
};

function getPipelineName(repositoryName, branchName) {
    // Map repository and branch to pipeline name
    const pipelineMap = {
        'repo1': {
            'main': 'common-pipeline',
            'develop': 'common-pipeline'
        },
        'repo2': {
            'main': 'common-pipeline',
            'develop': 'common-pipeline'
        }
    };
    
    return pipelineMap[repositoryName]?.[branchName];
}