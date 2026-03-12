"use client"

import React, { useState } from "react";
import { recommendCompressor, type AICompressorRecommenderOutput } from "@/ai/flows/ai-compressor-recommender";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, CheckCircle, ArrowRight } from "lucide-react";

export const CompressorSelector = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AICompressorRecommenderOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const input = {
      industryType: formData.get("industry") as string,
      application: formData.get("application") as string,
      requiredPressure: formData.get("pressure") as string,
      requiredAirflow: formData.get("airflow") as string,
      operatingHoursPerDay: parseInt(formData.get("hours") as string) || 8,
      desiredFeatures: ["Energy Efficiency", "Low Maintenance"],
    };

    try {
      const recommendation = await recommendCompressor(input);
      setResult(recommendation);
    } catch (err) {
      setError("Failed to generate recommendation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-12 space-y-4">
          <Badge className="bg-accent/10 text-accent hover:bg-accent/20 border-none px-4 py-1">
            AI Powered Tool
          </Badge>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            Find Your Perfect Compressor
          </h2>
          <p className="text-muted-foreground text-lg">
            Not sure which model fits your factory? Let our AI assistant analyze your requirements and recommend the ideal solution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card className="shadow-xl border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                Configure Your Needs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="industry">Industry Type</Label>
                    <Select name="industry" defaultValue="manufacturing">
                      <SelectTrigger>
                        <SelectValue placeholder="Select Industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="automotive">Automotive</SelectItem>
                        <SelectItem value="rice-mill">Rice Mill</SelectItem>
                        <SelectItem value="textile">Textile</SelectItem>
                        <SelectItem value="pharma">Pharma</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="application">Application</Label>
                    <Input id="application" name="application" placeholder="e.g. Pneumatic Tools" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pressure">Required Pressure (Bar/PSI)</Label>
                    <Input id="pressure" name="pressure" placeholder="e.g. 8 Bar" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="airflow">Required Airflow (CFM/LPM)</Label>
                    <Input id="airflow" name="airflow" placeholder="e.g. 50 CFM" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hours">Operating Hours per Day</Label>
                  <Input id="hours" name="hours" type="number" defaultValue="8" min="1" max="24" required />
                </div>

                <Button type="submit" className="w-full bg-accent hover:bg-accent/90 py-6 text-lg font-bold" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing Requirements...
                    </>
                  ) : (
                    "Get Smart Recommendation"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="min-h-[400px]">
            {result ? (
              <Card className="shadow-2xl border-2 border-accent/30 animate-in fade-in slide-in-from-right duration-500">
                <CardHeader className="bg-primary text-white rounded-t-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl mb-1">{result.modelRecommendation}</CardTitle>
                      <Badge variant="secondary" className="bg-white/20 text-white border-none">{result.recommendedType}</Badge>
                    </div>
                    <Sparkles className="w-6 h-6 text-accent" />
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Expert Justification
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">{result.justification}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-primary mb-2">Key Highlights</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {result.keyFeatures.map((feature, i) => (
                        <li key={i} className="text-sm flex items-center gap-2 bg-muted/50 p-2 rounded">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button className="w-full bg-accent hover:bg-accent/90 gap-2 h-12" asChild>
                    <a href={result.cta} target="_blank" rel="noopener noreferrer">
                      View Model Specs <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-8 bg-red-50 rounded-xl border border-red-100 text-red-600">
                <p>{error}</p>
                <Button variant="outline" onClick={() => setError(null)}>Try Again</Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-12 space-y-6 bg-white rounded-xl border-2 border-dashed border-muted">
                <div className="bg-muted/50 p-6 rounded-full">
                  <Sparkles className="w-12 h-12 text-muted-foreground" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-primary">Your Result Will Appear Here</h4>
                  <p className="text-muted-foreground">Fill out the form to get an AI-powered recommendation for your industry.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};