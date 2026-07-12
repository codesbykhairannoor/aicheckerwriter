import { pipeline } from '@huggingface/transformers';

class PipelineSingleton {
  static task = 'text-classification';
  static model = 'onnx-community/tmr-ai-text-detector-ONNX';
  static instance: any = null;

  static async getInstance(progress_callback: any = null) {
    if (this.instance === null) {
      this.instance = pipeline(this.task as any, this.model, { progress_callback });
    }
    return this.instance;
  }
}

self.addEventListener('message', async (event) => {
  const { text } = event.data;
  
  try {
    const classifier = await PipelineSingleton.getInstance((x: any) => {
      self.postMessage({ status: 'progress', data: x });
    });

    const output = await classifier(text);
    self.postMessage({ status: 'complete', output });
  } catch (error: any) {
    self.postMessage({ status: 'error', error: error.message });
  }
});
