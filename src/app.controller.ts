import { Controller, Get, Query } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('log')
  async sendLog(@Query('msg') msg: string) {
    const logData = {
      level: 'info',
      message: msg || 'Default log message',
      timestamp: new Date().toISOString(),
      service: 'nest-app-lab',
    };

    try {
      const url = 'http://127.0.0.1:8080/nestjs.log';
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(logData),
      });

      if (!response.ok) {
        console.error(`Fluentd error: ${response.statusText}`);
        return {
          status: 'Error',
          message: `Server responded with ${response.status}`,
        };
      }

      return { status: 'Sent to Fluentd', data: logData };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return { status: 'Network Error', error: errorMessage };
    }
  }
}
