module.exports = {
  default: {
    paths: ['feature/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['step-definations/**/*.ts'],
    format: ['progress', 'html:cucumber-report.html'],
    publishQuiet: true,
  },
};
