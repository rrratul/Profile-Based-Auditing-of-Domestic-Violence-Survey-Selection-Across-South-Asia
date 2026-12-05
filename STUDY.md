# Study protocol and data dictionary

## Population and outcome

The paper pools DHS Individual Recode records for women aged 15–49 in Afghanistan (2015), India (2019–21), Myanmar (2015–16), Nepal (2022) and Pakistan (2017–18). Table 3 describes the survey inventory. Bangladesh and Sri Lanka appear in the broader archive and are excluded from the five-country modeling population.

V044 codes 1, 2 and 3 count toward recorded selection. Code 1 denotes a completed interview, code 2 indicates privacy was unavailable and code 3 records another reason for non-interview. Within a sampled household, the formal selection probability scales with the inverse of the number of eligible women (V138).

## Profile construction and model comparison

The authors harmonized 61 numeric and eight categorical variables. They used 51 numeric and five categorical characteristics for profile discovery, excluding the outcome and design variables. Nineteen principal components retained 81.2% of variance. A six-cluster K-means fit on 199,853 women supplied profile assignments for the full population. Appendix F describes the profiles.

The pooled benchmark compares 22 learners with training and evaluation separated by country-specific primary sampling units. The fixed sampling-rule score and the fitted design-only model in the feature-block experiment use different scoring methods. In Table 11, adding woman-level characteristics to design plus country raises ROC-AUC from 0.8516 to 0.9161.

Country-specific models test whether a local fit improves on the local design score. Leave-one-country-out models train on the other four countries. Appendix J reports both comparisons. Profile labels describe patterns in these surveys. They do not identify clinical groups or individual experiences of violence.

## Aggregate CSV

Each row of [countries.csv](docs/data/countries.csv) describes one country. Values were transcribed from the [paper](docs/assets/paper.pdf).

| Columns | Definition | Source |
| --- | --- | --- |
| country, survey_year | DHS survey and round | Table 3 |
| women, selected, interviewed | Modeling population, selected for module, interviewed in module | Table 1 |
| selection_pct | Selected women as a percentage of the modeling population in that country | Table 1 |
| completion_among_selected_pct | Completed interviews as a percentage of selected women in that country | Table 1 |
| design_auc, local_auc | ROC-AUC of the local design baseline and within-country fitted model | Table 13 |
| transfer_auc | ROC-AUC in the held-out country | Table 14 |

The website rounds percentages to one decimal. The CSV preserves the percentages as printed in Table 1.

## Reproducing the results

The static website displays the country comparisons reported in the [aggregate CSV](docs/data/countries.csv). See the [README](README.md#edit-and-preview-the-website) to preview the page locally. Repeating the participant-level analysis requires authorized access to the five DHS surveys. The [notebook in this repository](audit_domvio_surveydata_southasia.ipynb) currently contains only a line break. Appendices F, H and J of the [paper](docs/assets/paper.pdf) document profile construction, model evaluation and cross-country comparisons.
