import { PagesRepository } from "../repository/pages-repository";
import { PageData } from "../types";

export class PagesService {
  private repo = new PagesRepository();

  async getPage(slug: string): Promise<PageData | null> {
    return this.repo.getPageBySlug(slug);
  }

  async listPages(): Promise<string[]> {
    return this.repo.getAllSlugs();
  }
}
