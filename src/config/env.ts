
type Env = {
  name: 'dev' | 'prod';
  api: {
     latencyMinMs: number;
    latencyMaxMs: number;
     failureRate: number;
     corruptRate: number;
    timeoutMs: number;
  };
  pageSize: number;
};

const dev: Env = {
  name: 'dev',
  api: {
    latencyMinMs: 150,
    latencyMaxMs: 650,
    failureRate: 0.08,
    corruptRate: 0.04,
    timeoutMs: 8000,
  },
  pageSize: 20,
};

const prod: Env = {
  ...dev,
  name: 'prod',
  api: { ...dev.api, failureRate: 0.02, corruptRate: 0.01 },
};

export const env: Env = __DEV__ ? dev : prod;
