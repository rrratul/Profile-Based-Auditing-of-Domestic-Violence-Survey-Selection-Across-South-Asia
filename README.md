# Profile-Based Auditing of Domestic Violence Survey Selection Across South Asia

**Mohammad Abu Obaida Mullick\*, Rezaur Rahman Ratul\*, Mymuna Nourin, and Md. Motaharul Islam**
United International University, Dhaka, Bangladesh. \*Equal contribution.

[Project website](https://rrratul.github.io/Profile-Based-Auditing-of-Domestic-Violence-Survey-Selection-Across-South-Asia/) · [Paper on OpenReview](https://openreview.net/forum?id=nkB0jIzhvx) · [Paper PDF](docs/assets/paper.pdf) · [Research poster](docs/assets/poster.pdf) · [BibTeX](docs/citation.bib)

Accepted at the NeurIPS 2026 [AI4Science](https://openreview.net/group?id=NeurIPS.cc/2026/Workshop/AI4Science/Authors) and [NewInML](https://openreview.net/group?id=NeurIPS.cc/2026/Workshop/NewInML/Authors) workshops.

## Who enters the module?

Of 796,374 women aged 15–49 interviewed in five Demographic and Health Surveys, 530,933 were selected for the domestic violence module and 107,437 completed it. The analysis asks how household sampling, demographics and socioeconomic profiles relate to recorded selection.

| Pooled predictor | ROC-AUC | PR-AUC |
| --- | ---: | ---: |
| Household sampling rule (1/k) | 0.8475 | 0.9203 |
| Logistic regression | 0.9022 | 0.9547 |
| HistGradientBoosting | 0.9167 | 0.9612 |

Table 10 reports held-out scores. India accounted for about 91% of the pooled sample and was the only country with a positive gain for its locally fitted profile model over the country-specific design baseline. The study measures differential survey coverage. Selection scores cannot establish violence prevalence or causes.

## Materials and analysis

- [Study protocol and data dictionary](STUDY.md) describes the outcome, population, profiles and evaluation.
- [Country summary CSV](docs/data/countries.csv) contains published aggregates from Tables 1, 3, 13 and 14.
- [Analysis notebook](audit_domvio_surveydata_southasia.ipynb) is at the repository root. The current upload contains only a line break. For the analysis methods and reported results, see the [paper and appendix](docs/assets/paper.pdf).
- The paper cites the [original analysis repository](https://github.com/maomullick/Audit-DomVio-SurveyData-SouthAsia). Access to participant-level DHS recodes is managed by [The DHS Program](https://dhsprogram.com/data/).
- [NSysS 2026 poster](docs/assets/poster.pdf) by Rezaur Rahman Ratul and Mohammad Abu Obaida Mullick.

[![Research poster preview](docs/assets/poster-preview.jpg)](docs/assets/poster.pdf)

## Build and preview

From the repository root, using Python 3:

```sh
python3 scripts/build.py
python3 -m http.server 3000 --directory docs
```

Open the local server on port 3000. The builder combines the country CSV, citation and HTML template into the static page. Edit the layout in `scripts/page.html` and styles in `docs/assets/site.css`. After changing the template or data, regenerate and commit `docs/index.html`. On each push to `main`, GitHub Actions builds the page and deploys the contents of `docs/` to GitHub Pages.

## Citation

Use the [BibTeX entry](docs/citation.bib) for the AI for Science workshop paper.
