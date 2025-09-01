import { getAssessments } from "@/actions/interview";
import StatsCards from "./_components/stats-cards";
import PerformanceChart from "./_components/performace-chart";
import QuizList from "./_components/quiz-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,

  CardDescription,
 
  CardHeader,
  CardTitle,
} from "@/components/ui/card"



export default async function InterviewPrepPage() {
  const assessments = await getAssessments();

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-6xl font-bold gradient-title">
          Interview Preparation
        </h1>
      </div>
      <div className="space-y-6">
        <StatsCards assessments={assessments} />
        <PerformanceChart assessments={assessments} />
        <QuizList assessments={assessments} />
      </div>
      <div className="mx-auto">
        <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="gradient-title text-3xl md:text-4xl">
                Mock InterView
              </CardTitle>
              <CardDescription>
                Review your interview performance
              </CardDescription>
            </div>
            <Link href='http://localhost:3001/'>
              <Button >
                
                Start Interview
              </Button>
            </Link>
          </div>
        </CardHeader>
        
        </Card>

      </div>
    </div>
  );
}
