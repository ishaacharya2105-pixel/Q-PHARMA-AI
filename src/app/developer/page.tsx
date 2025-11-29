import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code-block";
import { Badge } from "@/components/ui/badge";

const pythonCode = `
import requests
import json

API_URL = "https://api.qpharma.ai/v1/predict"
API_KEY = "YOUR_API_KEY"

payload = {
  "polarity": 75.5,
  "molecularWeight": 450.2,
  "bindingEnergy": -12.5
}

headers = {
  "Authorization": f"Bearer {API_KEY}",
  "Content-Type": "application/json"
}

try:
  response = requests.post(API_URL, headers=headers, data=json.dumps(payload))
  response.raise_for_status() # Raise an exception for bad status codes
  
  prediction = response.json()
  print(f"Predicted Activity: {prediction['activityLevel']}")
  print(f"Reasoning: {prediction['reasoning']}")

except requests.exceptions.RequestException as e:
  print(f"An error occurred: {e}")
`;

const jsCode = `
const API_URL = "https://api.qpharma.ai/v1/predict";
const API_KEY = "YOUR_API_KEY";

const payload = {
  polarity: 75.5,
  molecularWeight: 450.2,
  bindingEnergy: -12.5,
};

async function getPrediction() {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Authorization": \`Bearer \${API_KEY}\`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    const prediction = await response.json();
    console.log("Predicted Activity:", prediction.activityLevel);
    console.log("Reasoning:", prediction.reasoning);

  } catch (error) {
    console.error("An error occurred:", error);
  }
}

getPrediction();
`;

export default function DeveloperPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">
          Developer API
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-foreground/80 sm:mt-4">
          Integrate our quantum prediction model into your own research tools
          and workflows.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">API Endpoint</h2>
          <div className="flex items-center gap-4 p-4 bg-card rounded-lg">
            <Badge variant="outline" className="text-accent border-accent">
              POST
            </Badge>
            <code className="text-sm font-code text-foreground/90">
              /v1/predict
            </code>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Request Body</h2>
          <div className="p-4 bg-card rounded-lg font-code text-sm">
            <p>&#123;</p>
            <p className="ml-4">"polarity": &lt;number&gt;,</p>
            <p className="ml-4">"molecularWeight": &lt;number&gt;,</p>
            <p className="ml-4">"bindingEnergy": &lt;number&gt;</p>
            <p>&#125;</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Example Usage</h2>
          <Tabs defaultValue="python" className="w-full">
            <TabsList>
              <TabsTrigger value="python">Python</TabsTrigger>
              <TabsTrigger value="javascript">JavaScript</TabsTrigger>
            </TabsList>
            <TabsContent value="python">
              <CodeBlock code={pythonCode} />
            </TabsContent>
            <TabsContent value="javascript">
              <CodeBlock code={jsCode} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
