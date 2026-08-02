/**
 * Certificates Section
 *
 * Certificate gallery with modal details.
 */

"use client";

import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IconX, IconExternalLink, IconAward } from "@/components/ui/icons";
import { Reveal } from "@/components/reveal";
import { ExternalLink } from "@/components/ui/external-link";
import { profile, type Certificate } from "@/content/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reducedMotion = useReducedMotion();
  const open = selectedCert !== null;

  return (
    <Section
      sectionId="certificates"
      title="Certifications"
      subtitle="Professional certifications validating expertise across security, cloud, and infrastructure domains."
    >
      <Dialog.Root
        open={open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setSelectedCert(null);
        }}
      >
        {/* Certificate Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {profile.certificates.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.05} className="contents">
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  ref={(node) => {
                    triggerRefs.current[cert.id] = node;
                  }}
                  onPointerDown={() => {
                    setSelectedCert(cert);
                  }}
                  className="block h-full w-full text-left rounded-[--radius-lg] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--color-accent))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--color-bg))]"
                  aria-label={`Open certificate details for ${cert.title}`}
                >
                  <Card className="cursor-pointer hover:border-[hsl(var(--color-accent)/0.5)] transition-colors h-full">
                    <CardContent className="p-4">
                      <div className="w-10 h-10 rounded-[--radius-lg] bg-[hsl(var(--color-accent-subtle))] flex items-center justify-center mb-3">
                        <IconAward className="text-[hsl(var(--color-accent))]" size={20} />
                      </div>
                      <h4 className="font-display font-medium text-sm leading-tight mb-2 line-clamp-2">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-[hsl(var(--color-text-secondary))]">
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-[hsl(var(--color-text-muted))] mt-1">
                        {cert.date}
                      </p>
                    </CardContent>
                  </Card>
                </button>
              </Dialog.Trigger>
            </Reveal>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedCert && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild forceMount>
                <motion.div
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[var(--z-overlay)] bg-[hsl(0_0%_0%/0.8)]"
                />
              </Dialog.Overlay>

              <Dialog.Content
                forceMount
                aria-describedby={selectedCert.description ? "certificate-description" : undefined}
                onCloseAutoFocus={(event) => {
                  event.preventDefault();
                  triggerRefs.current[selectedCert.id]?.focus();
                }}
                className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-[var(--z-modal)] md:max-w-lg md:w-full outline-none"
              >
                <motion.div
                  initial={reducedMotion ? {} : { opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? {} : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="h-full md:h-auto"
                  role="presentation"
                >
                  <Card className="h-full md:h-auto overflow-auto">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="w-12 h-12 rounded-[--radius-xl] bg-[hsl(var(--color-accent-subtle))] flex items-center justify-center">
                          <IconAward className="text-[hsl(var(--color-accent))]" size={24} />
                        </div>
                        <Dialog.Close asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label="Close certificate details"
                            className="w-8 h-8 p-0"
                          >
                            <IconX size={18} />
                          </Button>
                        </Dialog.Close>
                      </div>

                      <Dialog.Title className="font-display text-xl font-semibold mb-2">
                        {selectedCert.title}
                      </Dialog.Title>

                      <div className="flex items-center gap-2 mb-4">
                        <Badge>{selectedCert.issuer}</Badge>
                        <span className="text-sm text-[hsl(var(--color-text-muted))]">
                          {selectedCert.date}
                        </span>
                      </div>

                      {selectedCert.description && (
                        <Dialog.Description
                          id="certificate-description"
                          className="text-[hsl(var(--color-text-secondary))] mb-4"
                        >
                          {selectedCert.description}
                        </Dialog.Description>
                      )}

                      {selectedCert.credentialId && (
                        <p className="text-sm text-[hsl(var(--color-text-muted))] mb-4">
                          Credential ID: {selectedCert.credentialId}
                        </p>
                      )}

                      {selectedCert.credentialUrl && (
                        <ExternalLink
                          href={selectedCert.credentialUrl}
                          className="inline-flex items-center gap-2"
                        >
                          <IconExternalLink size={16} />
                          Verify Credential
                        </ExternalLink>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </Dialog.Content>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </Section>
  );
}
