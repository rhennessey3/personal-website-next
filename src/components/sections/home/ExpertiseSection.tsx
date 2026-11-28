"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedText, Card3D, InteractiveBackground } from "@/components/ui/aceternity";
import { expertise } from "@/content/profile";

export function ExpertiseSection() {
  return (
    <InteractiveBackground
      className="py-16 rounded-xl"
      dotSize={2}
      dotSpacing={30}
      dotOpacity={0.3}
      dotColor="var(--primary)"
    >
      <section>
        <AnimatedText
          text="Areas of Expertise"
          className="text-3xl font-bold mb-8 text-center"
          delay={0.2}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {expertise.map((item) => (
            <Card3D key={item.title} className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{item.body}</p>
                </CardContent>
              </Card>
            </Card3D>
          ))}
        </div>
      </section>
    </InteractiveBackground>
  );
}
