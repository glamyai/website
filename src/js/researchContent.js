import livingOrganizationThesisEn from "../content/research/living-organization-thesis-en.md?raw";
import livingOrganizationThesisTr from "../content/research/living-organization-thesis-tr.md?raw";
import livingOrganizationThesisIt from "../content/research/living-organization-thesis-it.md?raw";

// Unlisted content travels only in its own noindex HTML, never in shared bundles.
const routeContent = document.querySelector('[data-research-content]');
export const researchDocuments = {
  ...(routeContent ? JSON.parse(routeContent.textContent) : {}),
  "living-organization-thesis": {
    en: livingOrganizationThesisEn,
    tr: livingOrganizationThesisTr,
    it: livingOrganizationThesisIt
  }
};
