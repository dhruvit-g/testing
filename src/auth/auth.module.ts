import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    // This provides the JwtService that AuthService is asking for
    JwtModule.register({
      secret: 'SECRET_KEY', // In production, use an environment variable
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService], // Export if other modules need it
})
export class AuthModule {}
