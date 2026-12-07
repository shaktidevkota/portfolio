import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from './api';
import seed from '../data/seed.json';
import type { Article, Certificate, Profile, Research, Skill } from '../types';

interface Content { profile: Profile; skills: Skill[]; certificates: Certificate[]; research: Research[]; articles: Article[]; loading: boolean; offline: boolean }

const initial: Content = {
  profile: seed.profile as unknown as Profile, skills: seed.skills as Skill[], certificates: seed.certificates as Certificate[],
  research: seed.research as unknown as Research[], articles: seed.articles as unknown as Article[], loading: true, offline: false,
};
const Ctx = createContext<Content>(initial);
export const useContent = () => useContext(Ctx);

/**
 * Loads content from the API. If the API is unreachable the bundled seed content (the same
 * facts as the database seed) is shown so the site never renders empty because of a server outage.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Content>(initial);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [profile, skills, certificates, research, articles] = await Promise.all([
          api<Profile | null>('/profile'), api<Skill[]>('/skills'), api<Certificate[]>('/certificates'),
          api<Research[]>('/research'), api<Article[]>('/articles'),
        ]);
        if (alive) setState({ profile: profile ?? initial.profile, skills, certificates, research, articles, loading: false, offline: false });
      } catch {
        if (alive) setState({ ...initial, loading: false, offline: true });
      }
    })();
    return () => { alive = false; };
  }, []);
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}
