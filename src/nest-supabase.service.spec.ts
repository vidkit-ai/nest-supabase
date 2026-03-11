import { Test, TestingModule } from '@nestjs/testing';
import { NestSupabaseService } from './nest-supabase.service';
import { MODULE_OPTIONS_TOKEN } from './nest-supabase.module-definition';

describe('NestSupabaseService', () => {
  let service: NestSupabaseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: MODULE_OPTIONS_TOKEN,
          useValue: {
            supabaseUrl: 'https://test.supabase.co',
            supabaseKey: 'test-anon-key',
          },
        },
        NestSupabaseService,
      ],
    }).compile();

    service = module.get<NestSupabaseService>(NestSupabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should expose Supabase client', () => {
    expect(service.client).toBeDefined();
    expect(service.getClient()).toBe(service.client);
  });

  it('should have from().select() API', () => {
    expect(service.client.from).toBeDefined();
    const chain = service.client.from('test_table').select();
    expect(chain).toBeDefined();
    expect(typeof chain.then).toBe('function');
  });
});
