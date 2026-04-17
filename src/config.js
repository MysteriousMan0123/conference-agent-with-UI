const CONFIG = {
  EXTRACTION_WEBHOOK:
    process.env.REACT_APP_EXTRACTION_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-extract",
  ENRICHMENT_WEBHOOK:
    process.env.REACT_APP_ENRICHMENT_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-enrich",
  LIFECYCLE_WEBHOOK:
    process.env.REACT_APP_LIFECYCLE_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-lifecycle",
  ZB_WEBHOOK:
    process.env.REACT_APP_ZB_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-zb",
  READ_WATERFALL_WEBHOOK:
    process.env.REACT_APP_READ_WATERFALL_WEBHOOK ||
    "https://workflows.toddle.tech/webhook/conference-read-waterfall",
};

export default CONFIG;
